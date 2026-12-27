var str =
  'pcre:"/qwe/U";offset:11;depth:11;nocase;uricontent:"|aa|";offset:22;depth:33;nocase;uricontent:"33";offset:2;depth:2;nocase;';
var arr = str.split(";");
var a = [];
var i = -1;
arr.forEach((item) => {
  if (
    item.startsWith("pcre:") ||
    item.startsWith("content:") ||
    item.startsWith("uricontent:")
  ) {
    i++;
    a[i] = [];
    a[i].push(item);
  } else if (item !== "") {
    a[i].push(item);
  }
});
var b = a.map((item) => item.join(";"));

var arr = str.split(";");
var a = [];
var i = -1;
arr.forEach((item) => {
  if (
    item.startsWith("pcre:") ||
    item.startsWith("content:") ||
    item.startsWith("urlcontent:")
  ) {
    i++;
    a[i] = [];
    a[i].push(item);
  } else if (item !== "") {
    a[i].push(item);
  }
});
var b = a.map((item) => item.join(";"));

var r =
  "616c657274206874747020616e7920616e79202d3e20616e7920616e792028666c6f773a546f5f5365727665723b6473697a653a3e313b646574656374696f6e5f66696c7465723a747261636b2062795f7372632c636f756e7420312c7365636f6e647320313b636f6e74656e743a227a7a223b6f66667365743a31313b64657074683a32323b6e6f636173653b757269636f6e74656e743a223131223b6f66667365743a3131313b64657074683a3131313b6e6f636173653b757269636f6e74656e743a22616161223b64697374616e63653a31313b77697468696e3a31313b6e6f636173653b636f6e74656e743a227373223b64697374616e63653a31313b77697468696e3a32323b6e6f636173653b29";
var arr = [];
var res = "";
for (var i = 0; i < r.length; i += 2) {
  var str = r.substr(i, 2);
  res += String.fromCharCode(parseInt(str, 16));
}
var stri = res;
