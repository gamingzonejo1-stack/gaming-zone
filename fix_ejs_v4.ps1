
$p = 'c:\Users\Lenovo\OneDrive\Desktop\gaming-zone-finalfix - Copy\gaming-zone\views\admin-dashboard.ejs'
$c = [System.IO.File]::ReadAllLines($p)
# Line 1982 (index 1981) and 1983 (index 1982)
$c[1981] = '                                                                          <%= product.stock > 0 ? "In Stock" : "Out of Stock" %>'
$c[1982] = 'REMOVE_LINE_Z'

$c | Where-Object { $_ -ne 'REMOVE_LINE_Z' } | Set-Content $p
