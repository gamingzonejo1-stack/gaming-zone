
$p = 'c:\Users\Lenovo\OneDrive\Desktop\gaming-zone-finalfix - Copy\gaming-zone\views\admin-dashboard.ejs'
$c = [System.IO.File]::ReadAllLines($p)

# Line 2108 is index 2107. Line 2109 is index 2108.
$c[2107] = '                                                                             onclick="showWalletModal(<%= user.id %>, ' + [char]39 + '<%= (user.name || user.email || ' + [char]39 + [char]39 + ').replace(/' + [char]39 + '/g, ' + [char]34 + '\\' + [char]39 + [char]34 + ') %>' + [char]39 + ', <%= typeof user.store_credit'
$c[2108] = 'REMOVE_X'

# Line 2132 is index 2131. Line 2133 is index 2132.
$c[2131] = '                                                                                   onclick="deleteUser(<%= user.id %>, ' + [char]39 + '<%= (user.name || user.email || ' + [char]39 + [char]39 + ').replace(/' + [char]39 + '/g, ' + [char]34 + '\\' + [char]39 + [char]34 + ') %>' + [char]39 + ')">'
$c[2132] = 'REMOVE_Y'

# Line 2139 is index 2138. Line 2140 is index 2139.
$c[2138] = '                                                                                   onclick="resetUserPassword(<%= user.id %>, ' + [char]39 + '<%= (user.email || ' + [char]39 + [char]39 + ').replace(/' + [char]39 + '/g, ' + [char]34 + '\\' + [char]39 + [char]34 + ') %>' + [char]39 + ')">'
$c[2139] = 'REMOVE_Z'

$c | Where-Object { $_ -ne "REMOVE_X" -and $_ -ne "REMOVE_Y" -and $_ -ne "REMOVE_Z" } | Set-Content $p
