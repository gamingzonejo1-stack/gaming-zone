# Flag Images Setup Instructions

## 📁 Folder Location
Place the flag images in:
```
/public/images/
```

## 📝 Exact File Names Required
You must name the files EXACTLY as shown (case-sensitive):

1. **Arabic Flag**: `flag-ar.svg` (or `flag-ar.png`)
2. **English Flag**: `flag-en.svg` (or `flag-en.png`)

Full paths:
- `/public/images/flag-ar.svg` (preferred) or `/public/images/flag-ar.png`
- `/public/images/flag-en.svg` (preferred) or `/public/images/flag-en.png`

**Note**: SVG format is preferred as it scales perfectly at any size. PNG is also supported.

## 📐 Recommended Image Size
- **Width**: 32 pixels
- **Height**: 22 pixels
- **Format**: SVG (preferred) or PNG (with transparency recommended)
- **Aspect Ratio**: ~1.45:1 (standard flag ratio)

## ✅ Checklist After Adding Images

1. ✅ Create `/public/images/` folder if it doesn't exist
2. ✅ Add `flag-ar.svg` or `flag-ar.png` (32x22px recommended)
3. ✅ Add `flag-en.svg` or `flag-en.png` (32x22px recommended)
4. ✅ Verify images are visible in navbar
5. ✅ Test hover tooltip shows "عربي" / "English"
6. ✅ Test language switch works correctly

## 🎨 Image Requirements

- **Background**: Transparent or white (will show on dark navbar)
- **Quality**: Clear and recognizable at small size
- **Style**: Can be flat or have subtle shadow (CSS adds shadow/border)
- **Colors**: Should be vibrant enough to show on dark background

## 🔍 Testing

After adding images:
1. Restart the server (`npm start`)
2. Check navbar - flags should appear as small icons
3. Hover over flags - tooltip should appear
4. Click flags - language should switch
5. If images don't load, check browser console for 404 errors

## 📝 Notes

- If images are missing, the code will fallback to emoji flags (🇯🇴 / 🇺🇸)
- Images are loaded with `onerror` fallback for graceful degradation
- CSS adds shadow and border for visibility on dark background

