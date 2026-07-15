(function(){

	var i;
	var jmpurl = "https://youtu.be/Dau7W3xKM50";
	var nghost = [
		"datapacket.com",
		"opera-mini.net",
		"dynamic.ppp.asahi-net.or.jp",
		
//		"sp49-104-46-110.msf.spmode.ne.jp",
		"???"
	];
	
	
	for (i=0; i<nghost.length; i++) {
		if (hostname.indexOf(nghost[i]) != -1) {
			location.href=jmpurl;
		};
	}
	
	var ua = navigator.userAgent.toUpperCase();
	if (ua.indexOf("FCG01") != -1) {
		location.href=jmpurl;
		return false;
	}
	if (ua.indexOf("SHV40") != -1) {
		location.href=jmpurl;
		return false;
	}
	if (ua.indexOf("FIREFOX") != -1) {
		if (ua.indexOf("WINDOWS") != -1) return true; 
		if (hostname.indexOf("mse.spmode.ne.jp") != -1) return true; 
		location.href=jmpurl;
		return false;
	}

	
	
}());

