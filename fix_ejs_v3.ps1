
$p = 'c:\Users\Lenovo\OneDrive\Desktop\gaming-zone-finalfix - Copy\gaming-zone\views\admin-dashboard.ejs'
$c = [System.IO.File]::ReadAllText($p)
$old1 = '.replace(/''/g, "' + [char]13 + [char]10 + '                                                                         \\''')'
$old2 = '.replace( / '' / g, "' + [char]10 + '                                                                         \\''')'
$new = '.replace(/''/g, \"\\\\''\")'
$found = $false
if ($c.Contains($old1)) { $c = $c.Replace($old1, $new); $found = $true; "Fixed CRLF" }
if ($c.Contains($old2)) { $c = $c.Replace($old2, $new); $found = $true; "Fixed LF" }
if (-not $found) { "Not found" }
[System.IO.File]::WriteAllText($p, $c)
