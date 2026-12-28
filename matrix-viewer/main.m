#import <UIKit/UIKit.h>
#import <QuartzCore/QuartzCore.h>
#import <CoreGraphics/CoreGraphics.h>
static NSString *Path(NSString *name) { return [[NSSearchPathForDirectoriesInDomains(NSDocumentDirectory,NSUserDomainMask,YES) objectAtIndex:0] stringByAppendingPathComponent:name]; }
@interface MatrixPDF : UIView
@property(nonatomic,assign) CGPDFPageRef page;
@property(nonatomic,copy) NSString *half;
@end
@implementation MatrixPDF
- (void)setPage:(CGPDFPageRef)p { if (_page) CGPDFPageRelease(_page); _page = p ? CGPDFPageRetain(p) : NULL; [self setNeedsDisplay]; }
- (void)dealloc { if (_page) CGPDFPageRelease(_page); }
- (void)drawRect:(CGRect)rect {
    [[UIColor whiteColor] setFill]; UIRectFill(self.bounds);
    if (!_page) return;
    CGContextRef c=UIGraphicsGetCurrentContext();
    CGContextSaveGState(c);
    CGContextTranslateCTM(c,0,self.bounds.size.height); CGContextScaleCTM(c,1,-1);
    CGRect full=self.bounds; if([self.half isEqualToString:@"left"]||[self.half isEqualToString:@"right"]){full.size.width*=2;if([self.half isEqualToString:@"right"])full.origin.x=-self.bounds.size.width;}
    CGContextClipToRect(c,self.bounds); CGContextConcatCTM(c,CGPDFPageGetDrawingTransform(_page,kCGPDFCropBox,full,0,YES));
    CGContextDrawPDFPage(c,_page); CGContextRestoreGState(c);
}
@end

#import <objc/runtime.h>
#import <CommonCrypto/CommonDigest.h>
#import "Store.h"

static NSString *file(NSString *name){
 NSString *dir=[NSSearchPathForDirectoriesInDomains(NSApplicationSupportDirectory,NSUserDomainMask,YES) objectAtIndex:0];
 [[NSFileManager defaultManager] createDirectoryAtPath:dir withIntermediateDirectories:YES attributes:nil error:NULL];
 return [dir stringByAppendingPathComponent:name];
}
static NSData *encode(id x){return x?[NSJSONSerialization dataWithJSONObject:x options:0 error:NULL]:nil;}
static id decode(NSData *d){return d?[NSJSONSerialization JSONObjectWithData:d options:0 error:NULL]:nil;}
static NSString *resource(NSString *name){return [[NSBundle mainBundle] pathForResource:name ofType:nil];}
static NSString *digest(NSData *d){
 unsigned char bytes[CC_SHA256_DIGEST_LENGTH]; CC_SHA256(d.bytes,(CC_LONG)d.length,bytes);
 NSMutableString *s=[NSMutableString string];for(int i=0;i<CC_SHA256_DIGEST_LENGTH;i++)[s appendFormat:@"%02x",bytes[i]];return s;
}
static UIBarButtonItem *button(NSString *name,id target,SEL sel){
 return [[UIBarButtonItem alloc]initWithTitle:name style:UIBarButtonItemStylePlain target:target action:sel];
}
static UIBarButtonItem *space(void){return [[UIBarButtonItem alloc]initWithBarButtonSystemItem:UIBarButtonSystemItemFlexibleSpace target:nil action:NULL];}

@interface PDFOwner : NSObject
@property(nonatomic,assign) CGPDFDocumentRef document;
@end
@implementation PDFOwner
- (void)dealloc{if(_document)CGPDFDocumentRelease(_document);}
@end

// Both navigation controllers use standard iOS 6 UIKit bars.
@interface SplitHost : UIViewController
- (void)setLeft:(UINavigationController *)left right:(UINavigationController *)right;
- (void)cycleWidth;
@end
@implementation SplitHost{
 UINavigationController *_left,*_right;
 CGFloat _widthFraction;
}
- (void)setLeft:(UINavigationController *)left right:(UINavigationController *)right{
 _left=left;_right=right;_widthFraction=.26;
 for(UINavigationController *nav in @[_left,_right]){
  [self addChildViewController:nav];[self.view addSubview:nav.view];[nav didMoveToParentViewController:self];
 }
 [self.view setNeedsLayout];
}
- (void)viewDidLayoutSubviews{
 [super viewDidLayoutSubviews];CGRect b=self.view.bounds;
 CGFloat w=_widthFraction==0?0:MIN(360,MAX(204,floor(b.size.width*_widthFraction)));
 _left.view.hidden=w==0;_left.view.frame=CGRectMake(0,0,w,b.size.height);
 _right.view.frame=CGRectMake(w+(w?1:0),0,b.size.width-w-(w?1:0),b.size.height);
}
- (void)cycleWidth{
 _widthFraction=_widthFraction==0?.26:_widthFraction<.30?.35:0;
 [self.view setNeedsLayout];
}
- (BOOL)shouldAutorotate{return YES;}
- (NSUInteger)supportedInterfaceOrientations{return UIInterfaceOrientationMaskAll;}
@end

@interface FileList : UITableViewController
@property(nonatomic,copy) void(^picked)(NSString *);
@end
@implementation FileList{
 NSArray *_paths;
}
- (void)viewDidLoad{
 [super viewDidLoad];self.title=@"교재 / 백업 열기";
 self.navigationItem.leftBarButtonItem=button(@"취소",self,@selector(close));
 NSMutableArray *files=[NSMutableArray array];
 for(NSString *dir in @[Path(@""),Path(@"Inbox")]){
  for(NSString *name in [[NSFileManager defaultManager] contentsOfDirectoryAtPath:dir error:NULL]){
   if([@[@"matrix",@"json",@"txt"] containsObject:name.pathExtension.lowercaseString])[files addObject:[dir stringByAppendingPathComponent:name]];
  }
 }
 _paths=[files sortedArrayUsingSelector:@selector(localizedCaseInsensitiveCompare:)];
 if(!_paths.count){
  self.tableView.tableHeaderView=[[UIView alloc]initWithFrame:CGRectMake(0,0,1,100)];
  UILabel *l=[[UILabel alloc]initWithFrame:CGRectMake(12,8,480,84)];
  l.numberOfLines=3;l.font=[UIFont systemFontOfSize:15];l.text=@"iTunes 파일 공유로 .matrix 또는 .json을 복사하거나 다른 앱에서 ‘MATRIX Viewer로 열기’를 사용하세요.";
  [self.tableView.tableHeaderView addSubview:l];
 }
}
- (void)close{if(self.picked)self.picked(nil);}
- (NSInteger)tableView:(UITableView *)t numberOfRowsInSection:(NSInteger)s{return _paths.count;}
- (UITableViewCell *)tableView:(UITableView *)t cellForRowAtIndexPath:(NSIndexPath *)p{
 UITableViewCell *c=[t dequeueReusableCellWithIdentifier:@"file"];
 if(!c)c=[[UITableViewCell alloc]initWithStyle:UITableViewCellStyleDefault reuseIdentifier:@"file"];
 c.textLabel.text=[_paths[p.row] lastPathComponent];return c;
}
- (void)tableView:(UITableView *)t didSelectRowAtIndexPath:(NSIndexPath *)p{if(self.picked)self.picked(_paths[p.row]);}
@end

// NSData's base64 initializer was introduced in iOS 7.
static NSData *decodeBase64(NSString *s){
 const char *str=[s UTF8String];size_t n=strlen(str);
 if(!n||n%4)return nil;
 NSMutableData *out=[NSMutableData dataWithLength:n/4*3];unsigned char *dst=out.mutableBytes;size_t w=0;
 for(size_t i=0;i<n;i+=4){
  unsigned v=0;int pad=0;
  for(int j=0;j<4;j++){
   unsigned char ch=str[i+j];int k;
   if(ch>='A'&&ch<='Z')k=ch-'A';else if(ch>='a'&&ch<='z')k=ch-'a'+26;else if(ch>='0'&&ch<='9')k=ch-'0'+52;else if(ch=='+')k=62;else if(ch=='/')k=63;
   else if(ch=='='&&j>=2&&i+4==n){pad++;k=0;}else return nil;
   if(pad&&ch!='=')return nil;v=(v<<6)|k;
  }
  dst[w++]=(v>>16)&255;if(pad<2)dst[w++]=(v>>8)&255;if(!pad)dst[w++]=v&255;
 }
 out.length=w;return out;
}

@interface Reader : UIViewController<UITableViewDataSource,UITableViewDelegate,UIScrollViewDelegate,UISearchBarDelegate,UIWebViewDelegate,UIAlertViewDelegate>{
 UIWebView *engine;
 BOOL ready;
 NSString *pendingPath;
 UIPopoverController *exportPopover;
 NSDictionary *book,*byID,*state,*previous;
 NSString *storage,*selected,*beforeID,*lastError;
 NSArray *rows;
 CGPDFDocumentRef pdf;
 UIViewController *sidebar;
 UITableView *table;
 UISearchBar *search;
 UIButton *filterButton;
 NSInteger filterIndex;
 UISegmentedControl *mode;
 UIScrollView *scroll;
 MatrixPDF *paper;
 UIBarButtonItem *undo,*prev,*next,*right,*wrong,*options,*share,*width,*importantButton,*kingButton;
 BOOL fitNeeded;
 CGSize viewport;
}
@property(nonatomic,weak) SplitHost *split;
@end
@implementation Reader
- (void)dealloc {if(pdf)CGPDFDocumentRelease(pdf);}
- (id)run:(NSString *)name args:(NSArray *)args{
 if(!ready){lastError=@"기록 엔진 준비 중입니다.";return nil;}
 NSString *input=[[NSString alloc]initWithData:encode(args) encoding:NSUTF8StringEncoding];
 NSString *arguments=[[NSString alloc]initWithData:encode(@[name,input?:@"null"]) encoding:NSUTF8StringEncoding];
 arguments=[arguments stringByReplacingOccurrencesOfString:@"\u2028" withString:@"\\u2028"];
 arguments=[arguments stringByReplacingOccurrencesOfString:@"\u2029" withString:@"\\u2029"];
 NSString *script=[NSString stringWithFormat:@"invoke.apply(null,%@)",arguments];
 NSString *result=[engine stringByEvaluatingJavaScriptFromString:script];
 NSDictionary *reply=decode([result dataUsingEncoding:NSUTF8StringEncoding]);
 lastError=reply[@"error"]?:@"데이터를 처리할 수 없습니다.";
 return reply[@"result"];
}
- (void)alertView:(UIAlertView *)alert didDismissWithButtonIndex:(NSInteger)idx{
 void (^handler)(NSInteger,UIAlertView *)=objc_getAssociatedObject(alert,"matrixHandler");
 if(handler)handler(idx,alert);
 objc_setAssociatedObject(alert,"matrixHandler",nil,OBJC_ASSOCIATION_COPY_NONATOMIC);
}
- (void)alert:(NSString *)title message:(NSString *)msg buttons:(NSArray *)buttons text:(NSString *)text handler:(void(^)(NSInteger,UIAlertView *))handler{
 UIAlertView *a=[[UIAlertView alloc]initWithTitle:title message:msg delegate:self cancelButtonTitle:@"취소" otherButtonTitles:nil];
 for(NSString *b in buttons)[a addButtonWithTitle:b];
 if(text){a.alertViewStyle=UIAlertViewStylePlainTextInput;[a textFieldAtIndex:0].text=text;}
 if(handler)objc_setAssociatedObject(a,"matrixHandler",handler,OBJC_ASSOCIATION_COPY_NONATOMIC);
 [a show];
}
- (void)message:(NSString *)msg{
 [[[UIAlertView alloc]initWithTitle:@"MATRIX" message:msg delegate:nil cancelButtonTitle:@"확인" otherButtonTitles:nil] show];
}
- (void)webViewDidFinishLoad:(UIWebView *)webView{
 if(ready)return;
 NSString *script=[NSString stringWithContentsOfFile:resource(@"model.js") encoding:NSUTF8StringEncoding error:NULL];
 [engine stringByEvaluatingJavaScriptFromString:script];
 ready=[[engine stringByEvaluatingJavaScriptFromString:@"typeof invoke"] isEqual:@"function"];
 if(!ready){[self message:@"기록 엔진을 시작하지 못했습니다."];return;}
 if(pendingPath){NSString *p=pendingPath;pendingPath=nil;[self restore];[self load:p startup:NO];}else [self restore];
}
- (void)setup:(UIViewController *)left{
 engine=[[UIWebView alloc]initWithFrame:CGRectZero];engine.delegate=self;engine.hidden=YES;
 sidebar=left;sidebar.title=@"문제 목록";[sidebar.view addSubview:engine];
 sidebar.navigationItem.leftBarButtonItem=button(@"열기",self,@selector(open));
 share=[[UIBarButtonItem alloc]initWithBarButtonSystemItem:UIBarButtonSystemItemAction target:self action:@selector(menu)];
 sidebar.navigationItem.rightBarButtonItem=share;

 CGRect bounds=sidebar.view.bounds;
 search=[[UISearchBar alloc]initWithFrame:CGRectMake(0,0,bounds.size.width,44)];
 search.autoresizingMask=UIViewAutoresizingFlexibleWidth;search.placeholder=@"문제 번호, 단원, 메모";search.delegate=self;
 [sidebar.view addSubview:search];
 filterButton=[UIButton buttonWithType:UIButtonTypeRoundedRect];
 filterButton.frame=CGRectMake(6,48,bounds.size.width-12,30);filterButton.autoresizingMask=UIViewAutoresizingFlexibleWidth;
 [self setFilterIndex:0];[filterButton addTarget:self action:@selector(filter) forControlEvents:UIControlEventTouchUpInside];
 [sidebar.view addSubview:filterButton];sidebar.view.backgroundColor=[UIColor whiteColor];
 table=[[UITableView alloc]initWithFrame:CGRectMake(0,84,bounds.size.width,bounds.size.height-84) style:UITableViewStylePlain];
 table.autoresizingMask=UIViewAutoresizingFlexibleWidth|UIViewAutoresizingFlexibleHeight;
 table.delegate=self;table.dataSource=self;table.rowHeight=56;
 table.tableFooterView=[UIView new];[sidebar.view addSubview:table];
 [engine loadHTMLString:@"<!DOCTYPE html><html><body></body></html>" baseURL:nil];
}
- (void)viewDidLoad{
 [super viewDidLoad];
 self.view.backgroundColor=[UIColor groupTableViewBackgroundColor];
 scroll=[[UIScrollView alloc]initWithFrame:self.view.bounds];scroll.autoresizingMask=UIViewAutoresizingFlexibleWidth|UIViewAutoresizingFlexibleHeight;
 scroll.maximumZoomScale=4;scroll.delegate=self;[self.view addSubview:scroll];
 paper=[MatrixPDF new];paper.backgroundColor=[UIColor whiteColor];[scroll addSubview:paper];
 mode=[[UISegmentedControl alloc]initWithItems:@[@"크게",@"전체"]];mode.selectedSegmentIndex=0;
 [mode addTarget:self action:@selector(refit) forControlEvents:UIControlEventValueChanged];
 width=button(@"목록",self,@selector(resize));
 self.navigationItem.leftBarButtonItem=width;
 options=button(@"메모",self,@selector(edit));
 self.navigationItem.rightBarButtonItems=@[options,[[UIBarButtonItem alloc]initWithCustomView:mode]];
 right=button(@"맞음",self,@selector(mark:));wrong=button(@"틀림",self,@selector(mark:));undo=button(@"되돌리기",self,@selector(revert));
 prev=button(@"이전",self,@selector(step:));next=button(@"다음",self,@selector(step:));
 importantButton=button(@"중요",self,@selector(markPriority:));kingButton=button(@"왕중요",self,@selector(markPriority:));
 self.toolbarItems=@[prev,space(),right,space(),wrong,space(),importantButton,kingButton,space(),undo,space(),next];
 [self.navigationController setToolbarHidden:NO animated:NO];
 [self show:nil];
}
- (void)resize{
 [self.split cycleWidth];
}
- (UIView *)viewForZoomingInScrollView:(UIScrollView *)v{return paper;}
- (void)scrollViewDidZoom:(UIScrollView *)v{
 CGSize b=v.bounds.size,c=v.contentSize;
 paper.center=CGPointMake(MAX(b.width,c.width)*0.5,MAX(b.height,c.height)*0.5);
}
- (void)scrollViewDidEndZooming:(UIScrollView *)v withView:(UIView *)view atScale:(CGFloat)scale{
 paper.contentScaleFactor=MIN(2.0,scale);[paper setNeedsDisplay];
}
- (void)didReceiveMemoryWarning{
 [super didReceiveMemoryWarning];paper.contentScaleFactor=1;[paper setNeedsDisplay];
}
- (void)refit{fitNeeded=YES;[self.view setNeedsLayout];}
- (void)viewDidLayoutSubviews{
 [super viewDidLayoutSubviews];CGSize b=scroll.bounds.size;
 if(!paper.page||b.width<1||b.height<1||(!fitNeeded&&CGSizeEqualToSize(b,viewport)))return;
 viewport=b;fitNeeded=NO;paper.contentScaleFactor=1;[scroll setZoomScale:1 animated:NO];
 id half=byID[selected][@"half"];
 paper.half=mode.selectedSegmentIndex==0&&([half isEqual:@"left"]||[half isEqual:@"right"])?half:nil;
 CGSize size=CGPDFPageGetBoxRect(paper.page,kCGPDFCropBox).size;
 if(CGPDFPageGetRotationAngle(paper.page)%180)size=CGSizeMake(size.height,size.width);
 if(paper.half)size.width/=2;
 CGFloat scale=mode.selectedSegmentIndex==0?b.width/size.width:MIN(b.width/size.width,b.height/size.height);
 paper.frame=CGRectMake(0,0,size.width*scale,size.height*scale);
 scroll.contentSize=paper.bounds.size;scroll.contentOffset=CGPointZero;
 [self scrollViewDidZoom:scroll];[paper setNeedsDisplay];
}
- (void)show:(NSString *)key{
 BOOL moved=!(selected==key||[selected isEqual:key]);
 selected=key;
 NSDictionary *x=key?byID[key]:nil,*p=key?state[@"progress"][key]:nil;
 BOOL has=x!=nil;
 NSUInteger i=has?[rows indexOfObject:key]:NSNotFound;
 prev.enabled=i!=NSNotFound&&i>0;next.enabled=i!=NSNotFound&&i+1<rows.count;
 right.enabled=wrong.enabled=options.enabled=mode.enabled=has;undo.enabled=previous!=nil;share.enabled=book!=nil;
 NSInteger priorityLevel=[p[@"priority"] isKindOfClass:NSNumber.class]?[p[@"priority"] integerValue]:[p[@"important"] boolValue]?1:0;
 importantButton.enabled=kingButton.enabled=has;
 importantButton.title=priorityLevel==1?@"★ 중요":@"중요";
 kingButton.title=priorityLevel==2?@"★★ 왕중요":@"왕중요";
 importantButton.style=priorityLevel==1?UIBarButtonItemStyleDone:UIBarButtonItemStylePlain;
 kingButton.style=priorityLevel==2?UIBarButtonItemStyleDone:UIBarButtonItemStylePlain;
 self.title=has?[NSString stringWithFormat:@"%@ · %@회",x[@"label"],p[@"attempts"]?:@0]:book?@"해당 문제 없음":@"교재 열기";
 self.navigationItem.prompt=has?[NSString stringWithFormat:@"교재 %@쪽   ·   PDF %@   ·   %@%@",[x[@"printedPage"] isKindOfClass:NSNumber.class]?x[@"printedPage"]:x[@"page"],x[@"page"],[p[@"last"] isEqual:@"wrong"]?@"틀림":[p[@"last"] isEqual:@"correct"]?@"맞음":@"결과 없음",priorityLevel==2?@"   ★★ 왕중요":priorityLevel==1?@"   ★ 중요":@""]:book?@"다른 필터를 선택하세요.":@"왼쪽 열기에서 .matrix 교재를 선택하세요.";
 paper.hidden=!has;
 CGPDFPageRef page=has?CGPDFDocumentGetPage(pdf,[x[@"page"] integerValue]):NULL;
 if(paper.page!=page){paper.page=page;[self refit];}
 else if(has&&moved)[self refit];
 if(i!=NSNotFound){
  NSIndexPath *path=[NSIndexPath indexPathForRow:i inSection:0];
  [table selectRowAtIndexPath:path animated:NO scrollPosition:UITableViewScrollPositionNone];
  if(![table.indexPathsForVisibleRows containsObject:path])[table scrollToRowAtIndexPath:path atScrollPosition:UITableViewScrollPositionMiddle animated:NO];
  [[NSUserDefaults standardUserDefaults]setObject:key forKey:storage];
 }
}
- (void)reload:(NSString *)wanted{
 if(!book)return;
 NSUInteger pos=selected?[rows indexOfObject:selected]:0;
 rows=[self run:@"list" args:@[book[@"items"],state,@(filterIndex),search.text?:@""]];
 [table reloadData];sidebar.title=[NSString stringWithFormat:@"%lu문항",(unsigned long)rows.count];
 [self show:wanted&&[rows containsObject:wanted]?wanted:rows.count?rows[MIN(pos==NSNotFound?0:pos,rows.count-1)]:nil];
}
- (NSArray *)filterNames{return @[@"전체",@"미풀이",@"오답",@"중요 이상",@"2회 이상",@"복습",@"왕중요"];}
- (void)setFilterIndex:(NSInteger)i{
 filterIndex=i;[filterButton setTitle:[NSString stringWithFormat:@"%@ ▾",[self filterNames][i]] forState:UIControlStateNormal];
}
- (void)filter{
 if(!book)return;[search resignFirstResponder];
 [self alert:@"문제 필터" message:nil buttons:[self filterNames] text:nil handler:^(NSInteger i,UIAlertView *a){
  if(i){[self setFilterIndex:i-1];selected=nil;[self reload:nil];}
 }];
}
- (void)searchBar:(UISearchBar *)s textDidChange:(NSString *)q{selected=nil;[self reload:nil];}
- (void)searchBarSearchButtonClicked:(UISearchBar *)s{[s resignFirstResponder];}
- (NSInteger)tableView:(UITableView *)t numberOfRowsInSection:(NSInteger)section{return rows.count;}
- (UITableViewCell *)tableView:(UITableView *)t cellForRowAtIndexPath:(NSIndexPath *)path{
 UITableViewCell *c=[t dequeueReusableCellWithIdentifier:@"row"];
 if(!c)c=[[UITableViewCell alloc]initWithStyle:UITableViewCellStyleSubtitle reuseIdentifier:@"row"];
 NSString *k=rows[path.row];NSDictionary *x=byID[k],*p=state[@"progress"][k];
 c.indentationLevel=[x[@"parentId"] isKindOfClass:NSString.class]?1:0;
 c.textLabel.text=[NSString stringWithFormat:@"%@%@",[p[@"priority"] integerValue]==2?@"★★ ":[p[@"important"] boolValue]?@"★ ":@"",x[@"label"]];
 c.detailTextLabel.text=[NSString stringWithFormat:@"%@쪽 · %@회%@%@%@",[x[@"printedPage"] isKindOfClass:NSNumber.class]?x[@"printedPage"]:x[@"page"],p[@"attempts"]?:@0,[p[@"last"] isEqual:@"wrong"]?@" · 틀림":[p[@"last"] isEqual:@"correct"]?@" · 맞음":@"",[p[@"everWrong"] boolValue]?([p[@"resolved"] boolValue]?@" · 복습 완료":@" · 복습"):@"",[p[@"memo"] length]?@" · 메모":@""];
 return c;
}
- (void)tableView:(UITableView *)t didSelectRowAtIndexPath:(NSIndexPath *)path{[search resignFirstResponder];[self show:rows[path.row]];}
- (void)step:(UIBarButtonItem *)sender{
 NSInteger i=(NSInteger)[rows indexOfObject:selected]+(sender==next?1:-1);
 if(i>=0&&i<(NSInteger)rows.count)[self show:rows[i]];
}
- (BOOL)save:(NSDictionary *)s prior:(NSDictionary *)old path:(NSString *)path{
 NSData *a=encode(old),*b=encode(s);
 if(!s||!b||(old&&!a)||!commitSnapshot(path.fileSystemRepresentation,a.bytes,a.length,b.bytes,b.length)){
  [self message:s?@"저장 실패. 이전 기록을 유지했습니다. 저장 공간을 확인하세요.":lastError];return NO;
 }return YES;
}
- (void)change:(NSString *)action value:(id)value{
 if(!selected)return;
 NSDictionary *s=[self run:@"change" args:@[state,selected,action,value?:@""]];
 if(![self save:s prior:state path:storage])return;
 previous=state;beforeID=selected;state=s;[self reload:selected];
}
- (void)mark:(UIBarButtonItem *)sender{[self change:sender==right?@"right":@"wrong" value:nil];}
- (void)markPriority:(UIBarButtonItem *)sender{
 if(!selected)return;
 NSDictionary *p=state[@"progress"][selected];
 NSInteger current=[p[@"priority"] isKindOfClass:NSNumber.class]?[p[@"priority"] integerValue]:[p[@"important"] boolValue]?1:0;
 NSInteger requested=sender==kingButton?2:1;
 [self change:@"priority" value:@(current==requested?0:requested)];
}
- (void)revert{
 if(!previous||![self save:previous prior:state path:storage])return;
 state=previous;previous=nil;
 if(![rows containsObject:beforeID]){[self setFilterIndex:0];search.text=@"";}
 [self reload:beforeID];
}
- (void)edit{
 NSDictionary *p=state[@"progress"][selected];
 NSMutableArray *buttons=[NSMutableArray arrayWithObject:@"메모 저장"];
 if([p[@"everWrong"] boolValue])[buttons addObject:[p[@"resolved"] boolValue]?@"다시 복습":@"복습 완료"];
 [self alert:byID[selected][@"label"] message:@"메모는 2,000자까지 저장됩니다." buttons:buttons text:p[@"memo"]?:@"" handler:^(NSInteger i,UIAlertView *a){
  if(i==1)[self change:@"memo" value:[a textFieldAtIndex:0].text];
  else if(i==2)[self change:@"done" value:nil];
 }];
}
- (void)open{
 if(!ready){[self message:@"기록 엔진 준비 중입니다."];return;}
 FileList *list=[FileList new];
 list.picked=^(NSString *p){[self dismissViewControllerAnimated:YES completion:^{if(p)[self load:p startup:NO];}];};
 UINavigationController *nav=[[UINavigationController alloc]initWithRootViewController:list];
 nav.modalPresentationStyle=UIModalPresentationFormSheet;
 [self presentViewController:nav animated:YES completion:nil];
}
- (void)combine:(NSDictionary *)local incoming:(NSDictionary *)incoming apply:(void(^)(NSDictionary *))apply{
 NSDictionary *result=[self run:@"merge" args:@[local,incoming,@NO]];
 if(!result){[self message:lastError];return;}
 if(![result[@"conflicts"] integerValue]){apply(result[@"state"]);return;}
 [self alert:@"기록 충돌" message:[NSString stringWithFormat:@"%@개 기록이 다릅니다. 유지하면 새 문항만 추가합니다. 교체하면 충돌 기록도 가져옵니다.",result[@"conflicts"]] buttons:@[@"유지",@"교체"] text:nil handler:^(NSInteger i,UIAlertView *a){
  if(i==1)apply(result[@"state"]);
  if(i==2){NSDictionary *r=[self run:@"merge" args:@[local,incoming,@YES]];if(r)apply(r[@"state"]);else [self message:lastError];}
 }];
}
- (NSDictionary *)snapshot:(NSString *)path index:(NSDictionary *)index{
 id d=decode([NSData dataWithContentsOfFile:path]);
 if(![d isKindOfClass:NSDictionary.class]||!d[@"progress"]||!d[@"legacyUnmapped"])return nil;
 return [self run:@"read" args:@[d,index,@NO]];
}
- (void)install:(NSDictionary *)s{
 state=s;previous=nil;[self setFilterIndex:0];search.text=@"";
 NSString *k=[[NSUserDefaults standardUserDefaults]stringForKey:storage];
 [self reload:k&&byID[k]?k:s[@"current"]];
}
- (void)load:(NSString *)path startup:(BOOL)startup{
 NSFileManager *fm=[NSFileManager defaultManager];
 if(!path)return;
 if(!ready){pendingPath=path;return;}
 if([[fm attributesOfItemAtPath:path error:NULL]fileSize]>32*1024*1024){[self message:@"파일 크기 제한은 32 MB입니다."];return;}
 NSData *raw=[NSData dataWithContentsOfFile:path options:NSDataReadingMappedIfSafe error:NULL];
 id d=decode(raw);
 if(![d isKindOfClass:NSDictionary.class]){[self message:@"읽을 수 없는 파일입니다."];return;}
 if(!startup&&([d[@"format"] isEqual:@"MATRIX-ALG-3"]||[d[@"format"] isEqual:@"MATRIX-ALG-1"])){
  if(![book[@"id"] isEqual:@"matrix-algebra-exponents"]){[self message:@"먼저 MATRIX 대수 1. 지수 교재를 여세요."];return;}
  NSDictionary *incoming=[self run:@"read" args:@[d,byID,@YES]];
  if(!incoming){[self message:lastError];return;}
  [self combine:state incoming:incoming apply:^(NSDictionary *s){
   if([s isEqual:state]||[self save:s prior:state path:storage]){[self install:s];[self message:@"백업을 확인했습니다. 동일 기록은 한 번만 반영됩니다."];}
  }];return;
 }
 if(![d[@"pdfBase64"] isKindOfClass:NSString.class]){[self message:@"PDF가 없는 교재입니다."];return;}
 NSData *bytes=decodeBase64(d[@"pdfBase64"]);
 if(bytes.length<5||memcmp(bytes.bytes,"%PDF-",5)){[self message:@"PDF 데이터 오류"];return;}
 NSString *hash=digest(bytes);
 if([d[@"id"] isEqual:@"matrix-algebra-exponents"]&&![hash isEqual:@"8cea95468f73151a64eb015ae7ba1e05559e45d08a4939c1a2664ca4e4eb3530"]){[self message:@"지수 원본 PDF와 다릅니다."];return;}
 CGDataProviderRef provider=CGDataProviderCreateWithCFData((__bridge CFDataRef)bytes);
 CGPDFDocumentRef doc=provider?CGPDFDocumentCreateWithProvider(provider):NULL;if(provider)CGDataProviderRelease(provider);
 if(!doc||!CGPDFDocumentIsUnlocked(doc)){if(doc)CGPDFDocumentRelease(doc);[self message:@"PDF 열기 실패"];return;}
 PDFOwner *owner=[PDFOwner new];owner.document=doc;
 NSMutableDictionary *meta=[d mutableCopy];[meta removeObjectsForKeys:@[@"pdfBase64",@"pageImages"]];
 NSDictionary *index=[self run:@"index" args:@[meta,@(CGPDFDocumentGetNumberOfPages(doc)),decode([NSData dataWithContentsOfFile:resource(@"catalog.json")])?:@[]]];
 if(!index){[self message:lastError];return;}
 for(NSDictionary *x in meta[@"items"]){
  CGPDFPageRef page=CGPDFDocumentGetPage(doc,[x[@"page"] integerValue]);
  if(!page||CGRectIsEmpty(CGPDFPageGetBoxRect(page,kCGPDFCropBox))){[self message:@"문제 페이지 오류"];return;}
 }
 NSDictionary *incoming=[self run:@"read" args:@[meta,index,@NO]];
 if(!incoming){[self message:lastError];return;}
 NSString *base=file([digest(encode(@[meta[@"id"],hash])) stringByAppendingString:@".json"]);
 NSString *source=file([digest(raw) stringByAppendingString:@".matrix"]);
 BOOL exists=[fm fileExistsAtPath:base],recovered=NO;
 NSDictionary *local=exists?[self snapshot:base index:index]:nil;
 if(!local&&(exists||[fm fileExistsAtPath:[base stringByAppendingString:@".bak"]])){
  local=[self snapshot:[base stringByAppendingString:@".bak"] index:index];
  if(!local){[self message:@"기록과 복구본을 읽을 수 없어 변경하지 않았습니다."];return;}
  recovered=YES;
 }
 if(!exists&&[meta[@"id"] isEqual:@"matrix-algebra-exponents"]){
  NSDictionary *old=[NSDictionary dictionaryWithContentsOfFile:Path(@"matrix-progress.plist")][meta[@"id"]];
  NSDictionary *archive=[NSDictionary dictionaryWithContentsOfFile:Path(@"matrix-legacy.plist")][meta[@"id"]];
  if(old||archive){
   NSMutableDictionary *migration=[@{@"progress":old?:@{}} mutableCopy];if(archive)migration[@"legacyUnmapped"]=archive;
   local=[self run:@"read" args:@[migration,index,@NO]];
   if(!local){[self message:lastError];return;}
  }
 }
 void (^activate)(NSDictionary *)=^(NSDictionary *s){
  if(![fm fileExistsAtPath:source]&&![raw writeToFile:source atomically:YES]){[self message:@"교재 저장 실패"];return;}
  if((!exists||recovered||![local isEqual:s])&&![self save:s prior:local path:base])return;
  [self view];paper.page=NULL;if(pdf)CGPDFDocumentRelease(pdf);
  pdf=CGPDFDocumentRetain(owner.document);
  book=d;byID=index;storage=base;
  [[NSUserDefaults standardUserDefaults]setObject:source.lastPathComponent forKey:@"lastPack"];
  [self install:s];if(recovered)[self message:@"저장 기록이 손상되어 직전 복구본을 사용했습니다."];
 };
 if(startup&&(exists||recovered))activate(local);
 else if(local)[self combine:local incoming:incoming apply:activate];
 else activate(incoming);
}
- (void)restore{
 NSString *name=[[NSUserDefaults standardUserDefaults]stringForKey:@"lastPack"];
 NSString *path=name?file(name):Path(@"current.matrix");
 if([[NSFileManager defaultManager]fileExistsAtPath:path])[self load:path startup:YES];
}
- (void)exportPhone:(BOOL)phone{
 NSMutableDictionary *s=[state mutableCopy];if(selected)s[@"current"]=selected;
 id result;
 if(phone)result=[self run:@"exportPhone" args:@[s]];
 else{NSMutableDictionary *out=[book mutableCopy];[out addEntriesFromDictionary:s];result=out;}
 NSData *data=encode(result);
 NSString *path=Path([NSString stringWithFormat:@"MATRIX-%@.%@",[[NSUUID UUID] UUIDString],phone?@"json":@"matrix"]);
 if(!data||![data writeToFile:path atomically:YES]){[self message:@"내보내기 실패"];return;}
 UIActivityViewController *vc=[[UIActivityViewController alloc]initWithActivityItems:@[[NSURL fileURLWithPath:path]] applicationActivities:nil];
 [exportPopover dismissPopoverAnimated:NO];
 exportPopover=[[UIPopoverController alloc]initWithContentViewController:vc];
 [exportPopover presentPopoverFromRect:CGRectMake(CGRectGetMidX(self.view.bounds),44,1,1) inView:self.view permittedArrowDirections:UIPopoverArrowDirectionAny animated:YES];
}
- (void)menu{
 BOOL isAlgebra=[book[@"id"] isEqual:@"matrix-algebra-exponents"];
 NSDictionary *backup=[self snapshot:[storage stringByAppendingString:@".bak"] index:byID];
 NSMutableArray *buttons=[NSMutableArray arrayWithObject:@"교재와 기록 (.matrix)"];
 if(isAlgebra)[buttons addObject:@"HTML / 휴대폰 기록 (.json)"];
 if(backup)[buttons addObject:@"직전 저장본으로 복구"];
 [self alert:book[@"title"] message:nil buttons:buttons text:nil handler:^(NSInteger i,UIAlertView *a){
  if(i==1)[self exportPhone:NO];
  else if(i==2&&isAlgebra)[self exportPhone:YES];
  else if(i>1&&backup){if([self save:backup prior:state path:storage])[self install:backup];}
 }];
}
@end

@interface App : UIResponder<UIApplicationDelegate>
@property(nonatomic,strong) UIWindow *window;
@property(nonatomic,strong) Reader *reader;
@end
@implementation App
- (BOOL)application:(UIApplication *)app didFinishLaunchingWithOptions:(NSDictionary *)opts{
 SplitHost *split=[SplitHost new];
 UIViewController *left=[UIViewController new];
 self.reader=[Reader new];self.reader.split=split;[self.reader setup:left];
 [split setLeft:[[UINavigationController alloc]initWithRootViewController:left] right:[[UINavigationController alloc]initWithRootViewController:self.reader]];
 self.window=[[UIWindow alloc]initWithFrame:[UIScreen mainScreen].bounds];self.window.rootViewController=split;[self.window makeKeyAndVisible];
 return YES;
}
- (BOOL)application:(UIApplication *)app openURL:(NSURL *)url sourceApplication:(NSString *)sourceApplication annotation:(id)annotation{
 if(!url.isFileURL||self.reader.presentedViewController)return NO;
 [self.reader load:url.path startup:NO];return YES;
}
@end
int main(int argc,char **argv){@autoreleasepool{return UIApplicationMain(argc,argv,nil,NSStringFromClass(App.class));}}
