
$p = 'c:\Users\Lenovo\OneDrive\Desktop\gaming-zone-finalfix - Copy\gaming-zone\views\admin-dashboard.ejs'
$c = [System.IO.File]::ReadAllLines($p)
# Line 1981 (index 1980) and 1982 (index 1981)
$c[1980] = '                                                                        <%= product.stock > 0 ? "In Stock" : "Out of Stock" %>'
$c[1981] = 'REMOVE_THIS_LINE_NOW'
$c | Where-Object { $_ -ne 'REMOVE_THIS_LINE_NOW' } | Set-Content $p
