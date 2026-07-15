#!/usr/bin/perl

print "Content-type: text/html", "\n\n";

$ua   = $ENV{'HTTP_USER_AGENT'};
if ($ua =~ /Firefox/) {
  print "<META HTTP-EQUIV=\"Refresh\" CONTENT=\"0; URL=http://www.ebbs.jp/\">xx\n\n";
}
