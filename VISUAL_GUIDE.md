# Visual Guide - What You'll See

## Form Layout & Design

```
┌────────────────────────────────────────────────────────┐
│                                                        │
│                  SOFT GRAY BACKGROUND                  │
│                                                        │
│              ┌──────────────────────────┐              │
│              │                          │              │
│              │     Get in Touch         │              │
│              │                          │              │
│              │  We'd love to hear from  │              │
│              │  you. Send us your       │              │
│              │  inquiry...              │              │
│              │                          │              │
│              │  ┌────────────────────┐  │              │
│              │  │ Full Name *         │  │              │
│              │  │ [_____________]     │  │              │
│              │  └────────────────────┘  │              │
│              │                          │              │
│              │  ┌────────────────────┐  │              │
│              │  │ Email Address *     │  │              │
│              │  │ [_____________]     │  │              │
│              │  └────────────────────┘  │              │
│              │                          │              │
│              │  ┌─────────────┐ ┌─────┐ │              │
│              │  │ Phone       │ │Co.  │ │              │
│              │  │ [_______]   │ │[__] │ │              │
│              │  └─────────────┘ └─────┘ │              │
│              │                          │              │
│              │  ┌────────────────────┐  │              │
│              │  │ Subject/Type ▼     │  │              │
│              │  │ General Inquiry    │  │              │
│              │  └────────────────────┘  │              │
│              │                          │              │
│              │  ┌────────────────────┐  │              │
│              │  │ Message *           │  │              │
│              │  │ [________________]  │  │              │
│              │  │ [________________]  │  │              │
│              │  │ [________________]  │  │              │
│              │  │ [20/20 minimum     │  │              │
│              │  └────────────────────┘  │              │
│              │                          │              │
│              │  Contact Method *       │              │
│              │  ◯ Email                │              │
│              │  ◯ Phone / WhatsApp     │              │
│              │                          │              │
│              │  ┌────────────────────┐  │              │
│              │  │ Send Inquiry        │  │              │
│              │  └────────────────────┘  │              │
│              │                          │              │
│              │  We respect your privacy. │            │
│              │  Your information...     │              │
│              │                          │              │
│              └──────────────────────────┘              │
│                     WHITE CARD                         │
│                                                        │
└────────────────────────────────────────────────────────┘
```

## Color Scheme

```
Primary Colors:
┌─────────────┬──────────────────┐
│ Blue (#2563eb) - Primary Button│  
│ Soft Gray (#f8fafc) - Background│
│ White - Card                    │
│ Red (#ef4444) - Errors          │
│ Green (#10b981) - Success       │
└─────────────┴──────────────────┘
```

## Typography

```
Heading (H1):        "Get in Touch"
                     ▲ 30px, Bold

Subheading:          "We'd love to hear from you..."
                     ▲ 16px, Gray

Field Labels:        "Full Name *"
                     ▲ 14px, Semibold

Input Text:          User input goes here
                     ▲ 14px, Regular

Error Messages:      ⚠ "Field is required"
                     ▲ 12px, Red, with icon

Success Message:     ✓ "Your inquiry has been sent!"
                     ▲ 12px, Green, with icon
```

## Form States

### 1. Empty Form (Initial State)
```
┌────────────────────────────────────┐
│ Get in Touch                        │
│                                    │
│ Full Name *                        │
│ [_________________ ] (placeholder)  │
│                                    │
│ Email Address *                    │
│ [_________________ ] (placeholder)  │
│                                    │
│ Subject / Inquiry Type *           │
│ [General Inquiry ▼ ] (dropdown)     │
│                                    │
│ Message *                          │
│ [________________________ ]         │
│ [________________________ ]         │
│ [________________________ ]         │
│ 0/20 minimum                       │
│                                    │
│ [    Send Inquiry    ]  (enabled)   │
└────────────────────────────────────┘
```

### 2. Validation Error State
```
┌────────────────────────────────────┐
│ Full Name *                        │
│ [_________________] (red border)    │
│ ⚠ Full Name is required (red text) │
│                                    │
│ Email Address *                    │
│ [test@example] (red border)        │
│ ⚠ Please enter valid email (red)   │
│                                    │
│ Message *                          │
│ [Hello world ] (red border)        │
│ ⚠ Message must be 20+ chars (red)  │
│ 11/20 minimum (showing progress)   │
│                                    │
│ [    Send Inquiry    ]             │
└────────────────────────────────────┘
```

### 3. Focus State
```
┌────────────────────────────────────┐
│ Email Address *                    │
│ [john@example.com] (blue ring)     │
│  ▲ Input has focus ring            │
│  ▲ Placeholder text hidden          │
│  ▲ Cursor visible                   │
│                                    │
│ Background: Slightly lighter       │
│ Border: Blue glow                  │
└────────────────────────────────────┘
```

### 4. Loading State
```
┌────────────────────────────────────┐
│ ...                                │
│                                    │
│ [    Sending...    ]  (disabled)    │
│ ▲ Button shows loading text         │
│ ▲ Button appears dimmed             │
│ ▲ Cannot click while loading        │
│                                    │
└────────────────────────────────────┘
```

### 5. Success State
```
┌────────────────────────────────────┐
│ ┌──────────────────────────────┐   │
│ │ ✓ Success!                   │   │
│ │                              │   │
│ │ Your inquiry has been        │   │
│ │ submitted successfully.      │   │
│ │ We'll get back to you soon.  │   │
│ │                              │   │
│ │ [GREEN BORDER & BACKGROUND]  │   │
│ └──────────────────────────────┘   │
│ ▲ Banner appears at top             │
│ ▲ Auto-hides after 5 seconds        │
│                                    │
│ [Form is cleared & ready]          │
│                                    │
│ Full Name                          │
│ [_________________ ]                │
│                                    │
│ (Form resets to initial state)     │
└────────────────────────────────────┘
```

## Responsive Design

### Desktop Layout
```
┌──────────────────────────────────────────────────────────┐
│                    2-column on desktop                   │
│                                                          │
│    ┌─────────────────┐    ┌─────────────────┐           │
│    │ Phone Number    │    │ Company Name    │           │
│    │ [_____________] │    │ [_____________] │           │
│    └─────────────────┘    └─────────────────┘           │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

### Mobile Layout
```
┌──────────────────┐
│ 1-column layout  │
│                  │
│ ┌──────────────┐ │
│ │ Phone        │ │
│ │ [__________] │ │
│ └──────────────┘ │
│                  │
│ ┌──────────────┐ │
│ │ Company      │ │
│ │ [__________] │ │
│ └──────────────┘ │
│                  │
└──────────────────┘
```

## Email Notification Example

### Admin Email (jayesh.r.hegde006@gmail.com)
```
Subject: New Inquiry: Support

────────────────────────────────────────

New Customer Inquiry

Name: John Doe
Email: john@example.com
Phone: +1 (555) 123-4567
Company: Acme Corp
Subject: Support
Preferred Contact: Email

──────────────────────────────────────

Message:

I'm having trouble with feature X. 
Can you help me troubleshoot the issue?
It's been happening since yesterday.

────────────────────────────────────────
```

### Confirmation Email (to user)
```
Subject: We received your inquiry

────────────────────────────────────────

Thank you for your inquiry!

Hi John Doe,

We have received your inquiry and will 
get back to you as soon as possible.

Our team typically responds within 
24-48 business hours.

Best regards,
Our Support Team

────────────────────────────────────────
```

## Dropdown Options

```
Subject / Inquiry Type ▼

┌──────────────────────┐
│ General Inquiry  ✓   │
│ Support              │
│ Sales                │
│ Partnership          │
│ Other                │
└──────────────────────┘
```

## Radio Button Selection

```
Contact Method

┌─ ◯ Email (not selected)
│  Alternative contact: Email address
│
├─ ◯ Phone / WhatsApp (selected)
│  ◉ WhatsApp message or call: Phone number
│
```

## Mobile View

```
┌─────────────────────────────────┐
│ Get in Touch                    │
│                                 │
│ Full Name *                     │
│ [_________________________]      │
│ (error: Field required)        │
│                                 │
│ Email Address *                 │
│ [_________________________]      │
│ (error: Invalid email)         │
│                                 │
│ Phone (optional)                │
│ [_________________________]      │
│                                 │
│ Company (optional)              │
│ [_________________________]      │
│                                 │
│ Subject/Type *                  │
│ [General Inquiry ▼ ]           │
│                                 │
│ Message * (20+ chars)           │
│ [_________________________]      │
│ [_________________________]      │
│ [_________________________]      │
│ 15/20 characters min            │
│                                 │
│ Contact Method                  │
│ ◯ Email                         │
│ ◉ Phone / WhatsApp             │
│                                 │
│ [   Send Inquiry   ]            │
│                                 │
│ Privacy notice...               │
│                                 │
└─────────────────────────────────┘
```

## Form Submission Flow (Visual)

```
1. USER SEES FORM
   ┌─────────────────┐
   │ [Inquiry Form]  │
   └─────────────────┘
          │
          ▼
          
2. USER FILLS & CLICKS SEND
   ┌─────────────────┐
   │ Sending...      │ (button shows)
   └─────────────────┘
          │
          ▼
          
3. VALIDATION HAPPENS
   ┌─────────────────┐
   │ Frontend Check  │
   │ Backend Check   │
   │ Email Sent      │
   │ SMS Sent        │
   └─────────────────┘
          │
          ▼
          
4. SUCCESS BANNER APPEARS
   ┌──────────────────────────┐
   │ ✓ Success!               │
   │ Your inquiry submitted.  │
   └──────────────────────────┘
   (Auto-hides in 5 seconds)
          │
          ▼
          
5. FORM RESETS
   ┌─────────────────┐
   │ [Empty Form]    │
   │ Ready for next  │
   └─────────────────┘
```

## Error Message Examples

```
✓ Valid                    | ✗ Invalid
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
john@example.com          | john (missing @)
+1 (555) 123-4567         | incomplete number
Hello, I need help        | Hi (too short)
(normal border)           | (red border + icon)
```

## Icons Used

```
AlertCircle (⚠)  - For error messages, validation errors
CheckCircle (✓)  - For success messages
(No other decorative icons)
```

## Animations

```
1. Input Focus
   Border: Gray → Blue (smooth)
   Background: Subtle highlight

2. Error Appearance
   Fade in + Slide down
   Border turns red

3. Success Banner
   Fade in + Slide down from top
   Auto-fade out after 5 seconds

4. Button Hover
   Background darker
   Slight shadow increase

5. Button Active (Pressing)
   Slight scale-down effect
```

## Accessibility Features

```
Label Association:     ◎ Each input has <label>
Keyboard Navigation:   ◎ Tab through all fields
Focus Indicators:      ◎ Blue ring on focus
Error Association:     ◎ aria-describedby
Color Contrast:        ◎ WCAG AA compliant
```

---

This visual guide shows exactly what you'll see when you run the form!

Start with `npm run dev` to see it in action. 🚀
