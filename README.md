# Smart Date Inserter

Insert dates quickly with natural language: today, tomorrow, +3d, next week, and more. Multiple date formats supported.

## Features

- 📅 **Quick Dates** - Buttons for common dates (today, tomorrow, etc.)
- 🔢 **Relative Dates** - Use +3d, -1w, +2m syntax
- 🎨 **Multiple Formats** - 6 different date formats
- ⏰ **Time Support** - Insert current time or datetime
- ⚡ **Fast Commands** - Dedicated commands for quick inserts
- 🌍 **German Months** - Full German month names supported

## Usage

### Date Picker Modal

1. Click ribbon icon (📅) or run command "Insert date"
2. Choose a quick date button, OR
3. Type a relative date (e.g., +5d), OR
4. Select a format and click a quick date
5. Date is inserted at cursor

### Quick Commands

Use these commands for instant insertion:
- "Insert today"
- "Insert tomorrow"
- "Insert yesterday"
- "Insert date (next week)"
- "Insert current time"
- "Insert date and time"

## Relative Date Syntax

Type these in the modal's relative date field:

| Syntax | Meaning | Example |
|--------|---------|---------|
| `+3d` | 3 days from now | Today + 3 days |
| `-2d` | 2 days ago | Today - 2 days |
| `+1w` | 1 week from now | Today + 7 days |
| `-1w` | 1 week ago | Today - 7 days |
| `+2m` | 2 months from now | Today + 2 months |
| `+1y` | 1 year from now | Today + 1 year |

**Units:** `d` = days, `w` = weeks, `m` = months, `y` = years

## Date Formats

Choose from 6 formats:

| Format | Example |
|--------|---------|
| DD.MM.YYYY | 03.10.2025 |
| YYYY-MM-DD | 2025-10-03 |
| DD/MM/YYYY | 03/10/2025 |
| MM/DD/YYYY | 10/03/2025 |
| MMMM DD, YYYY | Oktober 03, 2025 |
| DD. MMMM YYYY | 03. Oktober 2025 |

## Settings

- **Default Format** - Choose your preferred date format
  - Used for quick commands and default selection

## Examples

### Using Quick Dates

Click "Tomorrow" with format "DD.MM.YYYY" → `04.10.2025`

### Using Relative Dates

Type `+5d` with format "YYYY-MM-DD" → `2025-10-08`

### Using Commands

Run "Insert today" → Inserts today's date in default format

## Keyboard Shortcuts

Add custom hotkeys in Obsidian Settings → Hotkeys:
- "Insert date" - Open date picker
- "Insert today" - Insert today's date
- "Insert tomorrow" - Insert tomorrow's date
- "Insert current time" - Insert HH:MM
- "Insert date and time" - Insert date + time

## Tips

- Set your preferred format in settings for consistent dates
- Use relative dates for planning (e.g., +1w for next week's deadline)
- Combine with Quick Text Snippets for date-based templates
- Use keyboard shortcuts for ultra-fast insertion
- Create a hotkey for "Insert today" for daily notes

## License

MIT License - see LICENSE file

## Author

Michael Kupermann

## Credits

Built with [Obsidian API](https://github.com/obsidianmd/obsidian-api)
