
$p = 'c:\Users\Lenovo\OneDrive\Desktop\gaming-zone-finalfix - Copy\gaming-zone\views\admin-dashboard.ejs'
$c = [System.IO.File]::ReadAllText($p)
# Regex to match: .replace(/'/g, " followed by newline, optional spaces, and \\'")
# We replace it with the single-line version .replace(/'/g, "\\'")
$regex = '\.replace\(\/''\/g, "\s*[\r\n]+\s+\\\\\\''"\)'
$new = '.replace(/''/g, "\\\\''")'
$c = [System.Text.RegularExpressions.Regex]::Replace($c, $regex, $new)
[System.IO.File]::WriteAllText($p, $c, [System.Text.Encoding]::UTF8)
