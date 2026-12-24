// Private app directory, single writer on main thread. Never rotate corrupt data.
#include <unistd.h>
#include <fcntl.h>
#include <stdio.h>
#include <limits.h>
#include <errno.h>
#include <string.h>
static int stageFile(const char *path,const void *data,size_t size,char *tmp){
 if(!data||!size||snprintf(tmp,PATH_MAX,"%s.tmp",path)>=(int)PATH_MAX)return 0;
 int fd=open(tmp,O_WRONLY|O_CREAT|O_TRUNC,0600);
 if(fd<0)return 0;
 size_t pos=0;
 while(pos<size){
  ssize_t got=write(fd,(const char *)data+pos,size-pos);
  if(got<0&&errno==EINTR)continue;
  if(got<=0)break;
  pos+=got;
 }
 int ok=pos==size&&fsync(fd)==0;
 if(close(fd))ok=0;
 if(ok)return 1;
 unlink(tmp);return 0;
}
static int commitSnapshot(const char *path,const void *prior,size_t priorSize,const void *next,size_t size){
 char backup[PATH_MAX];
 if(snprintf(backup,sizeof(backup),"%s.bak",path)>=(int)sizeof(backup))return 0;
 char tmp[PATH_MAX],bakTmp[PATH_MAX];
 if(!stageFile(path,next,size,tmp))return 0;
 if(prior){
  if(!stageFile(backup,prior,priorSize,bakTmp)){unlink(tmp);return 0;}
  if(rename(bakTmp,backup)){unlink(tmp);unlink(bakTmp);return 0;}
 }
 if(rename(tmp,path)){unlink(tmp);return 0;}
 return 1;
}
