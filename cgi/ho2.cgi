#!/usr/bin/perl

print "Content-type: text/javascript", "\n\n";
$ip   = $ENV{'REMOTE_ADDR'};
$hostname = gethostbyaddr(pack("C4", split('\.', $ip)), 2) || "(none)";
print "ipaddress = \"$ip\";\n";
print "hostname = \"$hostname\";\n";
print "if (hostname == \"(none)\") {\n";

print " location.href=\"http://www.ebbs.jp/bbs.php?b=100080&guid=On\";\n";
print "}\n";
