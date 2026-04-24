# Chicago Parking Meter Interface

Redesigned parking meter interface based on real-world usability observations.

## Files

### Web Version (Desktop/Kiosk)
- `parking-meter-web.html`
- `parking-meter-web.css`

### Mobile Version
- `parking-meter-mobile.html`
- `parking-meter-mobile.css`

### Shared JavaScript
- `parking-meter.js` (works with both versions)

## Features Implemented

### ✅ Start Screen
- **Entire screen is tappable** - No need to find a small button
- Clear "TOUCH SCREEN TO BEGIN" message
- Animated pointer icon to draw attention
- Immediate response on tap/click

### ✅ License Plate Entry
- **Instructions shown upfront** - No confusion about stacked plates
- Example provided: "ABC 1234 → ABC1234"
- Large keyboard buttons (60-70px) for easy tapping
- Visual Illinois license plate preview
- Real-time character display
- Delete button clearly marked
- Continue button disabled until minimum 3 characters entered

### ✅ Time Selection
- **Preset time buttons** - No repeated arrow tapping
- Options: 15 min, 30 min, 45 min, 1 hr, 1.5 hrs, 2 hrs
- **Live price updates** when time is selected
- Selected option highlighted in blue
- Large total display at bottom

### ✅ Review Screen
- All details shown: Plate, Time, Zone, Total
- **Edit buttons** for plate and time - no need to restart
- Clear visual hierarchy
- Large text for outdoor visibility

### ✅ Payment Screen
- Large amount display
- Three payment options: Card, Tap, Coins
- Summary of transaction details
- Simple, uncluttered layout

### ✅ Confirmation Screen
- Success checkmark
- Expiration time calculated and displayed
- Receipt notice
- "New Transaction" button to start over

### ✅ Progress Indicator
- 5-step progress bar at top
- Shows current step highlighted
- Completed steps marked in green

## Design Principles

### Kiosk-Style Interface
- **Dark industrial design** - Black background (#1a1a1a)
- **High contrast** - White text on dark for outdoor visibility
- **Bold typography** - Arial Black for readability
- **Chunky borders** - 3-4px borders like physical kiosks
- **All-caps labels** - Government/municipal style
- **Minimal decoration** - Functional over decorative

### Usability Improvements
- **Large touch targets** (60-80px minimum)
- **Clear visual hierarchy**
- **Reduced cognitive load** - One task per screen
- **Error prevention** - Disabled buttons until valid input
- **Easy error recovery** - Edit buttons on review screen
- **Consistent layout** - Same button positions throughout

### Accessibility
- High contrast ratios
- Large text sizes (18-48px)
- Clear focus states
- Touch-friendly spacing
- Keyboard support for plate entry

## Configuration

Edit these values in `parking-meter.js`:

```javascript
const CONFIG = {
    hourlyRate: 2.00,           // Price per hour
    zone: '123',                // Parking zone number
    maxPlateLength: 10,         // Max plate characters
    minPlateLength: 3,          // Min plate characters
};
```

Edit colors in CSS files (`:root` section):

```css
:root {
    --kiosk-primary: #003d7a;      /* Chicago blue */
    --kiosk-accent: #00a3e0;       /* Highlight color */
    --kiosk-success: #2d8659;      /* Success green */
    /* ... more variables ... */
}
```

## Testing

1. Open `parking-meter-web.html` in a desktop browser
2. Open `parking-meter-mobile.html` on a mobile device or in mobile view
3. Test the flow:
   - Tap anywhere on start screen
   - Enter a license plate (min 3 characters)
   - Select a time option
   - Review and edit if needed
   - Proceed to payment
   - View confirmation

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- No external dependencies
- Pure HTML, CSS, and vanilla JavaScript

## Notes

- The interface is designed for outdoor use with bright sunlight
- Large buttons accommodate gloved hands or rushed users
- Progress bar helps users understand where they are in the process
- Edit functionality reduces frustration from mistakes
- Preset times eliminate tedious minute-by-minute selection
