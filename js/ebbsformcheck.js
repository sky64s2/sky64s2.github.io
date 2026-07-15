var e_title;
var e_meado;
var e_comment;



//タイトル
function title_check()
{
	var s;
	s = e_title.value;
	
	do {
		//	if (s.indexOf("メルカリ") != -1) break;
		//	if (s.match(/[メめ].?ー?.?[ルる].?[彼友カか]/)) break;
		if (s.indexOf("カノジョ") != -1) break;
		if (s.indexOf("かのじょ") != -1) break;
		if (s.match(/[小中㊥高][学校○]?[123456１２３４５６一ニ三四五六①②③④⑤⑥○]/)) break;
		if (s.match(/(むすめ|いもうと|子供|子ども|こども)/)) break;
		if (s.match(/(はめ|ハメ)/)) break;
		
		return true;
	} while(0);
	
	tobasi();
	return false
}

//メアド
function meado_check()
{
	var s;
	s = e_mado.value;
	

	var okmeado = [
	".jp",
	"mopera.net",
	"willcom.com",
	"au.com", 
	"gmail.com",
	"icloud.com",
	"outlook.com",
	".tk"
	];
	
	for (i=0; i<okmeado.length; i++) {
		if (s.indexOf(okmeado[i]) != -1) return true;
	}
	
	tobasi();
	return false
}

//本文
function comment_check()
{
	var ngwords = [
	"友達みたい",
	"お願いしますね↑↑",
	"カノジョ",
	"パパ活",
	"楽しみませ",
	"☆全国OK(",
	"エッチなことして"
	
	];
	
	
	var i;
	var s;
	var elms = document.getElementsByName("str_comment[]");
	s = elms[0].value;
	
//	s = s.replace(/+/g, '');
//	s = s.replace(/[○◎nー\s　]/g, '');

	do {
		if (s.indexOf("長文で") != -1) {
			if (s.match(/[めメ].?[るル].?[かカ彼].?/)) {
				break;
			}
		}
		
		if (s.match(/([セせ][フふ○　\s][レれ])/)) {
			break;
		}
		
		if (s.match(/(ク.ニ|クン.|.ンニ)/)) {
			break;
		}
		if (s.match(/[Jj][cCkK]/)) break;
		
		if (s.match(/[小中㊥高][学校○生\s]?[123456１２３４５６一ニ三四五六①②③④⑤⑥○]/)) break;
		if (s.match(/意味[のが]?(わかる|分かる|分る)/)) break;
		if (s.match(/(むすめ|いもうと)/)) break;
		if (s.match(/(せっくす|校内|親子|隠し|なりすま|婆|天才|かくし|連れ子)/)) break;
		if (s.match(/(ハメ|脱がせ)/)) break;

		if (s.match(/(こ|コ|子)\s?(ども|ドモ|供)/)) break;
		if (s.match(/(楽|らく|ラク|raku)(天|てん|テン|ten)/i)) break;


		//
		for (i=0; i<ngwords.length; i++) {
			if (s.indexOf(ngwords[i]) != -1) break;
		}
		
		return true;
	} while(0);
	
	tobasi();
	return false;
}


function tobasi()
{
	var jmpurl = "https://youtu.be/Dau7W3xKM50";
	
	location.href=jmpurl;
	return ;
}
	

//イベント登録
document.addEventListener('DOMContentLoaded', function() {
	
	//タイトル
	e_title = document.getElementsByName("str_title")[0];
	e_title.setAttribute("onchange", "title_check();");

	//メアド
	e_meado = document.getElementsByName("str_mail")[0];
	e_meado.setAttribute("onchange", "meado_check();");
	
	//コメント
	e_comment = document.getElementsByName("str_comment[]")[0];
	e_comment.setAttribute("onchange", "comment_check();");

});


(function(){
	var e=document.getElementById("jama");
	e.setAttribute("style", "z-index:-10;");
	e.innerHTML="";

	e=document.getElementById("ruru");
	
	e.innerHTML = 	`
<a href="http://page.ebbs.jp/?s=18714&guid=On">必読ページ</a>をよく読んで投稿してください。<br>
<br>
●禁止事項<br>
・当掲示板の趣旨に無関係な投稿禁止。<br>
・未成年の書き込み、閲覧、売買厳禁。<br>
・生脱がせ、性的な行為、取引相手に触れる行為の募集禁止<br>
・メル彼、メル友,通話、デート、食事、異性間交友の募集禁止<br>
・性器の写った画像や動画の取引禁止
・唾液、糞尿、血液等体液の取引禁止<br>
・本人の物以外の売買禁止<br>
・その他違法行為禁止。<br>
<br>
●投稿ガイドライン<br>
・『何を、どのように』売買したいのか、明記すること。<br>
・『詳細はメールで』などとぼかした表現をしないこと。<br>
・画像、動画販売(おまけの着画含む)には性器が写っていないこと、または修正方法(モザイク、ぼかし等)の明記すること。<br>
・子ども向け下着を売買する場合、誰が身に着けたのか明記すること。<br>
・詐欺被害等の報告は<a href="http://o.z-z.jp/?rand1">詐欺/意見掲示板</a>ですること。<br>
・自分の立てたスレッドは原則、自身で管理・削除すること。<br>
<strong>・管理人は投稿内容について、一切責任を持たない。</strong><br>
<br>
上記禁止事項、ガイドライン違反は削除及び投稿禁止にし、いかなる理由があっても解除しない。<br>
削除、投稿禁止についての問い合わせには一切返答しない。<br>
`;
	
}());

