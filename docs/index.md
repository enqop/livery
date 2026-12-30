# Enqop UI

React components on Base UI and Tailwind CSS 4, with themes that change everything. This folder describes the version you have installed.

## Read first

- [Principles](principles.md): the ideas behind every decision. Two minutes.
- [Patterns](patterns.md): how components fit together into pages, forms and lists.
- [Theming](theming.md): make a theme, change one, use tokens in your own markup.
- [Tokens](tokens.md): every variable a theme can set.
- [Install](install.md) and [coding agents](agents.md).

## Rules

1. Look for a component below before you write markup. Read its page: it says when to use it, and when not to.
2. For everything else use tokens: `bg-card`, `text-muted-foreground`, `border-input`, `rounded-surface`, `type-heading`. Never hex colours, Tailwind palette colours or `dark:` colours.
3. The signal colour marks what is current, selected or live. One `default` button per view.
4. Every control has a name. `label` and `title` props are required for that reason.
5. Icons come from `lucide-react`, without a size: components set it.
6. Run `npx enqop-ui check` at the end and fix what it finds.

## Components

### Actions

| Component | |
| --- | --- |
| [Button](components/button.md) | Does something on this page. |
| [CommandPalette](components/command-palette.md) | Every page and action of the app, found by typing. Opens with ⌘K or Ctrl K. |
| [DropdownMenu](components/dropdown-menu.md) | A list of actions behind one button. |
| [IconButton](components/icon-button.md) | A square button with an icon and no visible text. Its `label` is required. |

### Forms

| Component | |
| --- | --- |
| [Checkbox](components/checkbox.md) | One thing that can be on or off, applied when the form is sent. |
| [Combobox](components/combobox.md) | One choice from a long list, found by typing. |
| [Field](components/field.md) | Gives one control its label, its hint and its error, and connects all three for screen readers. |
| [Input](components/input.md) | One line of text. |
| [NumberField](components/number-field.md) | A number that can be typed or changed one step at a time. |
| [OtpField](components/otp-field.md) | A short code from an email, a text message or an authenticator app. |
| [RadioGroup](components/radio-group.md) | One choice from two to five, all visible. |
| [Select](components/select.md) | One choice from a short list, in a popup. |
| [Slider](components/slider.md) | A number chosen by feel, on a line between two ends. |
| [Switch](components/switch.md) | A setting that takes effect the moment it is switched. |
| [Textarea](components/textarea.md) | Several lines of text. It grows as people write. |
| [ToggleGroup](components/toggle-group.md) | One choice from two to five short options, in one row. It takes effect right away. |

### Overlays

| Component | |
| --- | --- |
| [AlertDialog](components/alert-dialog.md) | Asks before something that can't be undone. It has to be answered; pressing outside does nothing. |
| [Dialog](components/dialog.md) | A task or a question on top of the page, which waits until it is answered or closed. |
| [Popover](components/popover.md) | A small panel tied to the control that opened it. |
| [Sheet](components/sheet.md) | A panel from the edge of the screen, for details or controls that go with the page. |
| [Term](components/term.md) | A word in running text that explains itself when it is pressed. |
| [Tooltip](components/tooltip.md) | Names a control when someone hovers or focuses it. |

### Navigation

| Component | |
| --- | --- |
| [Accordion](components/accordion.md) | Sections that open under their titles. |
| [AppShell](components/app-shell.md) | The frame of a tool: navigation at the side, work in the middle. On a phone the navigation moves into a sheet. |
| [Breadcrumb](components/breadcrumb.md) | Where this page sits, with a way back to each level above it. |
| [PageHeader](components/page-header.md) | The start of a page inside an app: its name, its state and its actions. |
| [Pagination](components/pagination.md) | Moves through a long list one page at a time, and says how long it is. |
| [SiteHeader](components/site-header.md) | The bar at the top of a website: the name, the main pages and one or two actions. On a phone the links move into a sheet. |
| [Steps](components/steps.md) | How far along someone is in a sequence with a known number of steps. |
| [Tabs](components/tabs.md) | Different content in the same place, one panel at a time. |

### Display

| Component | |
| --- | --- |
| [Avatar](components/avatar.md) | A person's picture, or their initials. |
| [Badge](components/badge.md) | A short status or category beside the thing it describes. |
| [Card](components/card.md) | A surface for one subject: its title, its content and what can be done with it. |
| [CodeBlock](components/code-block.md) | Code to read or to copy, with an optional explanation for each line. |
| [DescriptionList](components/description-list.md) | The facts about one thing: names on one side, values on the other. |
| [Kbd](components/kbd.md) | A keyboard shortcut, written the way the reader's own keyboard writes it. |
| [LineChart](components/line-chart.md) | How numbers change over time, with exact values under the pointer or the arrow keys. |
| [Separator](components/separator.md) | A thin line between two groups. |
| [Sparkline](components/sparkline.md) | The shape of a number over time, small enough to sit beside it. |
| [Stat](components/stat.md) | One number that matters, with its name and its direction. |
| [Table](components/table.md) | Many records with the same facts, to compare or to scan. |
| [Timeline](components/timeline.md) | What happened, in order, with the time of each event. |

### Feedback

| Component | |
| --- | --- |
| [Alert](components/alert.md) | A message that stays on the page until its cause is gone. |
| [Empty](components/empty.md) | What a list or a page shows when it has nothing in it. |
| [Meter](components/meter.md) | How full something is right now, between two stems. |
| [Progress](components/progress.md) | How far a task has come. |
| [Skeleton](components/skeleton.md) | A quiet placeholder in the shape of content that is still loading. |
| [Spinner](components/spinner.md) | A dot travelling between two stems. It takes the size and colour of the text around it. |
| [Toaster](components/toast.md) | Where toasts appear. Render it once, near the root of the app. |

### Brand

| Component | |
| --- | --- |
| [EnqopMark](components/logo.md) | The Enqop mark: what is left of "qop" when only the stems of q and p stay, holding the o. |
| [Theme](components/theme.md) | Shows one part of a page in another theme. Popups opened inside it stay in that theme. |

### Setup

| Component | |
| --- | --- |
| [LinkProvider](components/provider.md) | Makes every link that Enqop UI renders use your router's link component. Without it, links are plain `<a>` elements and navigation reloads the page. |
