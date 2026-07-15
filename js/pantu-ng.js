//ìäçeã÷é~

function NGua_and_host()
{
	//"100080"=îÑÇËÇ‹Ç∑
	
	var uas   = [
		
		["ebbs", "ppp.bbiq.jp", "Mozilla"],
//		["ebbs", ".jp", "Firefox/94.0"],
		["ebbs", "gd.netyou.jp", "Mozilla"],
		["ebbs", "commufa.jp", "Firefox"],
		["ebbs", "opera-mini.net", "SHV40"],
		["ebbs", "opera-mini.net", "Mozilla"],
		["ebbs", "au-net.ne.jp", "Android 7.0; SCV31 Build/NRD90M"],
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


if (document.URL.indexOf("m=create") != -1) {
	if (NGua_and_host() == false) {
		location.href = "http://www.ebbs.jp/bbs.php?b=100080&guid=On";
	}
}

