//ìäçeã÷é~

function NGhost()
{
	var hosts = [
		"nttpc.ne.jp",
		"end_"];
	
	for (n=0; n<hosts.length;n++) {
		if (hostname.indexOf(hosts[n]) != -1) return false;
	}
	return true;
}

function NGua_and_host()
{
	//"no=4"=JCKÇÃåCâ∫
	
	var uas   = [
		
		["no=4", "bbtec", "Chrome"],
		["end_", , "end_", "end_"]
	];
		
	
	
	for (n=0; n<uas.length;n++) {
		if (
			(document.URL.indexOf(uas[n][0]) != -1) &&
			(navigator.userAgent.indexOf(uas[n][2]) != -1) &&
			(hostname.indexOf(uas[n][1]) != -1) 
		) 	return false;
	}

	return true;

}



(function () {
	var jogai = 0;
	
	if (document.URL.indexOf("res_write.php") == -1) return false ;

	if (jogai == 0) {
		if (NGhost() == false) {
			location.href = "http://kbbs.jp/?id=foot";
		}
		if (NGua_and_host() == false) {
			location.href = "http://kbbs.jp/?id=foot";
		}
	}


})();

