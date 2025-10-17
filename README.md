# Sales Leaderboard

A responsive, interactive sales leaderboard that displays SDR performance metrics with automatic scoring and ranking.

## Features

- 📊 **Automatic Scoring**: Conversations (1pt) + Pitches (3pts) + Meetings Booked (5pts)
- 🏆 **Top 3 Highlighting**: Gold, silver, bronze styling for top performers
- 📱 **Fully Responsive**: Works perfectly on desktop and mobile
- 🔄 **Dynamic Data Loading**: Reads from local CSV file
- 🎨 **Modern Design**: Clean, professional interface with smooth animations
- 📈 **Real-time Updates**: Just update the CSV and refresh

## Quick Start

1. **Clone or download** this repository
2. **Update the CSV data** in `sdr-data.csv` with your team's metrics
3. **Open `index.html`** in any web browser
4. **Deploy to GitHub Pages** for team access

## File Structure

```
sales-leaderboard/
├── index.html          # Main HTML file
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript for data loading and display
├── sdr-data.csv        # Your team's performance data
└── README.md           # This file
```

## Updating Data

### CSV Format
Your `sdr-data.csv` file should have these exact column headers:
```csv
Name,Conversations,Pitches,Meetings Booked
Sarah Johnson,45,28,12
Mike Chen,38,22,15
```

### Steps to Update
1. Edit `sdr-data.csv` with new data
2. Save the file
3. Refresh the webpage
4. Leaderboard automatically updates with new rankings

## Scoring System

| Metric | Points |
|--------|--------|
| Conversations | 1 point each |
| Pitches | 3 points each |
| Meetings Booked | 5 points each |

**Example**: 25 conversations + 15 pitches + 8 meetings = 25(1) + 15(3) + 8(5) = 110 points

## GitHub Pages Deployment

1. Push this code to a GitHub repository
2. Go to repository Settings → Pages
3. Select "Deploy from a branch" → "main" → "/ (root)"
4. Your leaderboard will be live at `https://yourusername.github.io/repository-name`

## Customization

### Colors & Styling
Edit `styles.css` to match your brand:
- Change the gradient background colors
- Update the gold/silver/bronze colors for top performers
- Modify fonts and spacing

### Scoring Formula
Edit the `calculateScore` function in `script.js`:
```javascript
calculateScore(conversations, pitches, meetings) {
    return (conversations * 1) + (pitches * 3) + (meetings * 5);
}
```

### Auto-refresh
Uncomment the last line in `script.js` to auto-refresh every 5 minutes:
```javascript
setInterval(() => window.location.reload(), 300000);
```

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest) 
- ✅ Safari (latest)
- ✅ Mobile browsers

## No Dependencies

This leaderboard runs entirely in the browser with no external dependencies, frameworks, or build tools required. Perfect for quick deployment and easy maintenance.

## Troubleshooting

**"Unable to load CSV data" error?**
- Ensure `sdr-data.csv` is in the same folder as `index.html`
- Check that CSV has the correct column headers
- If testing locally, use a local server (not file:// protocol)

**Data not updating?**
- Hard refresh the page (Ctrl+F5 or Cmd+Shift+R)
- Check browser console for errors
- Verify CSV format matches the example