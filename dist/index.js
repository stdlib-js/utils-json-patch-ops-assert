"use strict";var n=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(i){throw (r=0, i)}};};var s=n(function(b,t){
var u=require('@stdlib/assert-is-array/dist'),o=require('@stdlib/assert-is-plain-object/dist'),v=require('@stdlib/assert-is-string/dist').isPrimitive,l=require('@stdlib/assert-deep-equal/dist'),a=require('@stdlib/error-tools-fmtprodmsg/dist'),q=require('@stdlib/utils-json-pointer-has/dist'),g=require('@stdlib/utils-json-pointer-get/dist');function w(e,r,i){if(!o(e)&&!u(e))throw new TypeError(a("invalid argument. First argument must be an object or an array. Value: `%s`.",e));if(!v(r))throw new TypeError(a('null39',r));if(!q(e,r))throw new Error(a("invalid operation. Target location does not exist. Value: `%s`.",r));return l(g(e,r),i)}t.exports=w
});var f=s();module.exports=f;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
