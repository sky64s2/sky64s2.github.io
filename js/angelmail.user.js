// ==UserScript==
// @name        angelmail
// @namespace   rice_ja
// @description チャット画面から受信メール一覧ページヘのリンクを挿入
// @include     http://www.angel-live.com/*
// @version     1.01
// ==/UserScript==

var url = location.href;
if (url.indexOf("http://www.angel-live.com/cr/") != -1) {
	
	var pcode = "performerCode=" + parseInt(url.substring(url.indexOf("/cr/p")+5));//パフォーマーコード
	var scode = url.substring(url.indexOf("sessionCode="));//セッションコード
	
	inbox = "受信メール一覧".link("http://ap.angel-live.com/a_memMailInboxList_wy.html?limit=30&" + pcode + "&" + scode);
	sent  = "送信メール一覧".link("http://ap.angel-live.com/a_memMailSentList_wy.html?limit=30&" + pcode + "&" + scode );
	
	//挿入ノード生成
	var insElem = document.createElement("div");
	insElem.id = "linkinbox";
	insElem.innerHTML = inbox + " | " + sent;
	insElem.setAttribute("style","line-height:1.2em;text-align:center;");

	//指定ノードの手前に挿入
	var elm = document.getElementById("menu");
	elm.parentNode.insertBefore(insElem,elm);
}

