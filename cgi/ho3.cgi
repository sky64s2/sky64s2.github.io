#!/usr/bin/perl

print "Content-type: text/javascript", "\n\n";
$ip   = $ENV{'QUERY_STRING'};
$hostname = gethostbyaddr(pack("C4", split('\.', $ip)), 2) || "(none)";
print "var ipaddress = \"$ip\";\n";
print "var hostname = \"$hostname\";\n";
