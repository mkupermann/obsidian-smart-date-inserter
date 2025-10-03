const { Plugin, PluginSettingTab, Setting, Notice, MarkdownView, Modal } = require('obsidian');

const DEFAULT_SETTINGS = {
    defaultFormat: 'DD.MM.YYYY',
    formats: [
        'DD.MM.YYYY',
        'YYYY-MM-DD',
        'DD/MM/YYYY',
        'MM/DD/YYYY',
        'MMMM DD, YYYY',
        'DD. MMMM YYYY'
    ]
};

class DatePickerModal extends Modal {
    constructor(app, plugin) {
        super(app);
        this.plugin = plugin;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.addClass('date-picker-modal');

        contentEl.createEl('h3', { text: 'Insert Date' });

        // Quick date buttons
        const quickSection = contentEl.createDiv({ cls: 'date-quick-section' });
        quickSection.createEl('h4', { text: 'Quick Dates' });

        const quickButtons = quickSection.createDiv({ cls: 'date-quick-buttons' });

        const quickDates = [
            { label: 'Today', offset: 0 },
            { label: 'Tomorrow', offset: 1 },
            { label: 'Yesterday', offset: -1 },
            { label: 'In 3 days', offset: 3 },
            { label: 'In 1 week', offset: 7 },
            { label: 'In 1 month', offset: 30 }
        ];

        quickDates.forEach(({ label, offset }) => {
            const btn = quickButtons.createEl('button', {
                text: label,
                cls: 'date-quick-btn'
            });
            btn.onclick = () => {
                const date = this.getDateWithOffset(offset);
                this.insertDate(date);
            };
        });

        // Relative date input
        const relativeSection = contentEl.createDiv({ cls: 'date-relative-section' });
        relativeSection.createEl('h4', { text: 'Relative Date' });
        relativeSection.createEl('p', {
            text: 'Examples: +5d, -2w, +1m, +1y',
            cls: 'date-hint'
        });

        const relativeInput = relativeSection.createEl('input', {
            type: 'text',
            placeholder: '+3d, -1w, +2m, etc.',
            cls: 'date-relative-input'
        });

        relativeInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const date = this.parseRelativeDate(relativeInput.value);
                if (date) {
                    this.insertDate(date);
                } else {
                    new Notice('Invalid format. Use +5d, -2w, +1m, +1y');
                }
            }
        });

        // Format selector
        const formatSection = contentEl.createDiv({ cls: 'date-format-section' });
        formatSection.createEl('h4', { text: 'Format' });

        this.selectedFormat = this.plugin.settings.defaultFormat;

        const formatButtons = formatSection.createDiv({ cls: 'date-format-buttons' });

        this.plugin.settings.formats.forEach(format => {
            const btn = formatButtons.createEl('button', {
                text: format,
                cls: 'date-format-btn'
            });

            if (format === this.selectedFormat) {
                btn.addClass('active');
            }

            btn.onclick = () => {
                formatButtons.querySelectorAll('.date-format-btn').forEach(b => b.removeClass('active'));
                btn.addClass('active');
                this.selectedFormat = format;
            };
        });

        relativeInput.focus();
    }

    getDateWithOffset(days) {
        const date = new Date();
        date.setDate(date.getDate() + days);
        return date;
    }

    parseRelativeDate(input) {
        input = input.trim().toLowerCase();

        const match = input.match(/^([+\-]?)(\d+)([dwmy])$/);
        if (!match) return null;

        const sign = match[1] === '-' ? -1 : 1;
        const amount = parseInt(match[2]) * sign;
        const unit = match[3];

        const date = new Date();

        switch (unit) {
            case 'd':
                date.setDate(date.getDate() + amount);
                break;
            case 'w':
                date.setDate(date.getDate() + amount * 7);
                break;
            case 'm':
                date.setMonth(date.getMonth() + amount);
                break;
            case 'y':
                date.setFullYear(date.getFullYear() + amount);
                break;
        }

        return date;
    }

    formatDate(date, format) {
        const months = [
            'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
            'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'
        ];

        const monthsShort = [
            'Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun',
            'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'
        ];

        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const monthName = months[date.getMonth()];
        const monthNameShort = monthsShort[date.getMonth()];

        return format
            .replace('YYYY', year)
            .replace('MMMM', monthName)
            .replace('MMM', monthNameShort)
            .replace('MM', month)
            .replace('DD', day);
    }

    insertDate(date) {
        const formatted = this.formatDate(date, this.selectedFormat);
        this.plugin.insertText(formatted);
        this.close();
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}

class SmartDateInserterPlugin extends Plugin {
    async onload() {
        console.log('Smart Date Inserter: Loading...');

        await this.loadSettings();

        // Add ribbon icon
        this.addRibbonIcon('calendar', 'Insert Date', () => {
            this.openDatePicker();
        });

        // Main command
        this.addCommand({
            id: 'open-date-picker',
            name: 'Insert date',
            callback: () => this.openDatePicker()
        });

        // Quick date commands
        this.addCommand({
            id: 'insert-today',
            name: 'Insert today',
            callback: () => this.insertQuickDate(0)
        });

        this.addCommand({
            id: 'insert-tomorrow',
            name: 'Insert tomorrow',
            callback: () => this.insertQuickDate(1)
        });

        this.addCommand({
            id: 'insert-yesterday',
            name: 'Insert yesterday',
            callback: () => this.insertQuickDate(-1)
        });

        this.addCommand({
            id: 'insert-next-week',
            name: 'Insert date (next week)',
            callback: () => this.insertQuickDate(7)
        });

        // Insert current time
        this.addCommand({
            id: 'insert-current-time',
            name: 'Insert current time',
            callback: () => {
                const time = new Date().toLocaleTimeString('de-DE', {
                    hour: '2-digit',
                    minute: '2-digit'
                });
                this.insertText(time);
            }
        });

        // Insert datetime
        this.addCommand({
            id: 'insert-datetime',
            name: 'Insert date and time',
            callback: () => {
                const now = new Date();
                const date = this.formatDate(now, this.settings.defaultFormat);
                const time = now.toLocaleTimeString('de-DE', {
                    hour: '2-digit',
                    minute: '2-digit'
                });
                this.insertText(`${date} ${time}`);
            }
        });

        this.addSettingTab(new SmartDateInserterSettingTab(this.app, this));
    }

    openDatePicker() {
        new DatePickerModal(this.app, this).open();
    }

    insertQuickDate(offset) {
        const date = new Date();
        date.setDate(date.getDate() + offset);
        const formatted = this.formatDate(date, this.settings.defaultFormat);
        this.insertText(formatted);
    }

    formatDate(date, format) {
        const months = [
            'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
            'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'
        ];

        const monthsShort = [
            'Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun',
            'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'
        ];

        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const monthName = months[date.getMonth()];
        const monthNameShort = monthsShort[date.getMonth()];

        return format
            .replace('YYYY', year)
            .replace('MMMM', monthName)
            .replace('MMM', monthNameShort)
            .replace('MM', month)
            .replace('DD', day);
    }

    insertText(text) {
        const view = this.app.workspace.getActiveViewOfType(MarkdownView);

        if (!view || !view.editor) {
            new Notice('No active editor');
            return;
        }

        view.editor.replaceSelection(text);
    }

    async loadSettings() {
        this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    }

    async saveSettings() {
        await this.saveData(this.settings);
    }

    onunload() {
        console.log('Smart Date Inserter: Unloaded');
    }
}

class SmartDateInserterSettingTab extends PluginSettingTab {
    constructor(app, plugin) {
        super(app, plugin);
        this.plugin = plugin;
    }

    display() {
        const { containerEl } = this;
        containerEl.empty();

        containerEl.createEl('h2', { text: 'Smart Date Inserter Settings' });

        new Setting(containerEl)
            .setName('Default Format')
            .setDesc('Default date format for quick inserts')
            .addDropdown(dropdown => {
                this.plugin.settings.formats.forEach(format => {
                    dropdown.addOption(format, format);
                });
                dropdown.setValue(this.plugin.settings.defaultFormat);
                dropdown.onChange(async (value) => {
                    this.plugin.settings.defaultFormat = value;
                    await this.plugin.saveSettings();
                });
            });

        containerEl.createEl('h3', { text: 'Usage' });

        const usageList = containerEl.createEl('ul');
        usageList.createEl('li', { text: 'Use ribbon icon or command "Insert date"' });
        usageList.createEl('li', { text: 'Quick commands: "Insert today", "Insert tomorrow", etc.' });
        usageList.createEl('li', { text: 'Relative dates: +3d (3 days), -1w (1 week ago), +2m (2 months), +1y (1 year)' });
        usageList.createEl('li', { text: 'd = days, w = weeks, m = months, y = years' });

        containerEl.createEl('h3', { text: 'Available Formats' });
        const formatList = containerEl.createEl('ul');
        this.plugin.settings.formats.forEach(format => {
            const example = this.plugin.formatDate(new Date(), format);
            formatList.createEl('li', { text: `${format} → ${example}` });
        });
    }
}

module.exports = SmartDateInserterPlugin;
