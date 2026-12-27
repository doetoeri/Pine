import {requireProfile} from '../../lib/class-accounts.mjs';
import {firestore} from '../../lib/firebase.mjs';
import {makeHandler} from './index.mjs';
export default makeHandler({
 requireProfile,firestore,origins:['https://pincon.app','https://www.pincon.app']
});
