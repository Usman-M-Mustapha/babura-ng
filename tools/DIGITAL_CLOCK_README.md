# Digital Clock - Multiple Time Zones

## 🌍 Features

### Display Time Across Zones
- View current time in multiple time zones simultaneously
- Shows time, date, and UTC offset
- Beautiful card-based interface
- Real-time updates every second

### Customize Zones
- Add/remove time zones
- Select from all available world time zones
- Save preferences to browser
- Reset to default zones

### Smart Features
- Local time display
- UTC offset calculation
- Active zone counter
- Responsive design (mobile-friendly)
- Dark mode friendly

---

## 🚀 Usage

### Open the Clock

1. **In Browser:**
   ```
   http://localhost/babura-ng/tools/digital-clock.html
   ```
   OR
   ```
   Open digital-clock.html in any browser
   ```

### Manage Time Zones

1. **Show/Hide Zone:**
   - Check/uncheck in the timezone list
   - Changes apply instantly

2. **Add Custom Zone:**
   - Select timezone from dropdown
   - Click "Add Timezone"
   - It appears with other clocks

3. **Reset or Clear:**
   - Click "Reset Default" to go back to 6 default zones
   - Click "Clear All" to remove all zones

---

## 📍 Default Time Zones

```
1. New York (America/New_York)
2. London (Europe/London)
3. Tokyo (Asia/Tokyo)
4. Dubai (Asia/Dubai)
5. Sydney (Australia/Sydney)
6. Mumbai (Asia/Kolkata)
```

---

## 🎨 Features Explained

### Clock Display
- **City Name** - Location name (e.g., "New York")
- **Time** - Current time (HH:MM:SS AM/PM)
- **Timezone** - Full timezone identifier
- **UTC Offset** - How many hours ahead/behind UTC
- **Date** - Full date (Month Day, Year)

### Stats Dashboard
- **Active Zones** - Number of displayed zones
- **Local Time** - Your computer's current time
- **UTC Offset** - Your timezone's offset

---

## 💾 Storage

Your selected time zones are saved in browser's localStorage:
- Persists across page refreshes
- Unique to each browser/computer
- Clear browser data to reset

---

## 🔧 Technical Details

### Time Calculation
Uses JavaScript's `Intl.DateTimeFormat` API:
- Accurate timezone conversion
- Supports all world time zones
- Handles daylight saving time automatically

### Supported Browsers
- Chrome/Chromium (all versions)
- Firefox (all versions)
- Safari (all versions)
- Edge (all versions)

### Performance
- Updates every 1 second
- Minimal CPU usage
- No external libraries needed

---

## 🎯 Use Cases

1. **Business:** Track time across different offices
2. **Remote Teams:** Coordinate meetings across zones
3. **Trading:** Monitor market opening times
4. **Travel Planning:** Check destination times
5. **International Calls:** Verify call times
6. **Project Management:** Manage deadline zones

---

## 📱 Mobile Compatible

✅ Works on:
- iPhone/iPad (Safari)
- Android (Chrome, Firefox)
- Tablets
- Desktop

Responsive grid adjusts to screen size.

---

## 🎨 Customization

You can modify:

### Colors
Edit CSS variables in the style section:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Update Interval
Change update frequency:
```javascript
setInterval(updateClocks, 1000); // 1000ms = 1 second
```

### Default Zones
Edit the `defaultTimezones` array:
```javascript
const defaultTimezones = [
    { name: 'Your City', timezone: 'Timezone/City' },
    // Add more...
];
```

---

## ⚡ Keyboard Shortcuts

| Action | How |
|--------|-----|
| Add Zone | Select + Click "Add Timezone" |
| Remove Zone | Uncheck from list |
| Clear All | Click "Clear All" button |
| Reset Default | Click "Reset Default" button |

---

## 🐛 Troubleshooting

### Time Appears Wrong
- Check your computer's system time
- Verify timezone selection
- Clear browser cache

### Timezone Not Showing
- Ensure it's selected in the list
- Try adding from dropdown menu
- Refresh the page

### Data Not Saving
- Check if localStorage is enabled
- Try different browser
- Clear browser cookies/cache

---

## 📊 Time Zone Categories

Available zones include:
- **Americas:** New York, Los Angeles, Mexico City, Toronto, São Paulo
- **Europe:** London, Paris, Berlin, Moscow, Istanbul
- **Asia:** Tokyo, Shanghai, Hong Kong, Bangkok, Singapore, Mumbai, Dubai
- **Oceania:** Sydney, Melbourne, Auckland, Fiji
- **Africa:** Cairo, Johannesburg, Lagos, Nairobi

---

## 💡 Tips

1. **For Meetings:** Add all participant zones
2. **For Trading:** Add market open times
3. **For Teams:** Add team member locations
4. **For Travel:** Add destination timezone
5. **For Reference:** Keep UTC time as reference

---

**Enjoy tracking time globally!** 🌍⏰
