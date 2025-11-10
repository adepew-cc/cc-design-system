---
layout: layouts/base.njk
title: Alert
description: Alert message component for displaying important notifications and feedback
permalink: /design-system/alert/
category: Feedback
componentType: alert
navOrder: 10
navLabel: Alert
tags:
  - component
  - feedback
  - alert
  - notification
  - message
  - banner
templateEngineOverride: njk, md
---

# Alert

Alert components display important messages and notifications to users. The ClearCo UI library provides a comprehensive Alert component with multiple variants, colors, and features.

## Alert Variants

### Info Alert

{% componentDemo "alert" %}
variant: info
title: Information
message: This is an informational alert message.
{% endcomponentDemo %}

### Success Alert

{% componentDemo "alert" %}
variant: success
title: Success
message: Your changes have been saved successfully.
{% endcomponentDemo %}

### Warning Alert

{% componentDemo "alert" %}
variant: warning
title: Warning
message: Please review your input before proceeding.
{% endcomponentDemo %}

### Error Alert

{% componentDemo "alert" %}
variant: error
title: Error
message: An error occurred while processing your request.
{% endcomponentDemo %}

## Alert Without Title

{% componentDemo "alert" %}
variant: info
message: This is an alert without a title.
{% endcomponentDemo %}

## Alert with Icon

### Info with Icon

{% componentDemo "alert" %}
variant: info
title: New Feature Available
message: Check out our new dashboard analytics!
withIcon: true
{% endcomponentDemo %}

### Success with Icon

{% componentDemo "alert" %}
variant: success
title: Upload Complete
message: Your file has been uploaded successfully.
withIcon: true
{% endcomponentDemo %}

### Warning with Icon

{% componentDemo "alert" %}
variant: warning
title: Storage Almost Full
message: You are using 90% of your storage quota.
withIcon: true
{% endcomponentDemo %}

### Error with Icon

{% componentDemo "alert" %}
variant: error
title: Connection Failed
message: Unable to connect to the server. Please try again.
withIcon: true
{% endcomponentDemo %}

## Closable Alert

{% componentDemo "alert" %}
variant: info
title: Dismissible Alert
message: Click the close button to dismiss this alert.
withCloseButton: true
{% endcomponentDemo %}

## Alert Colors

### Blue

{% componentDemo "alert" %}
color: blue
title: Blue Alert
message: This alert uses a custom blue color scheme.
withIcon: true
{% endcomponentDemo %}

### Green

{% componentDemo "alert" %}
color: green
title: Green Alert
message: This alert uses a custom green color scheme.
withIcon: true
{% endcomponentDemo %}

### Red

{% componentDemo "alert" %}
color: red
title: Red Alert
message: This alert uses a custom red color scheme.
withIcon: true
{% endcomponentDemo %}

### Yellow

{% componentDemo "alert" %}
color: yellow
title: Yellow Alert
message: This alert uses a custom yellow color scheme.
withIcon: true
{% endcomponentDemo %}

## Alert with Actions

{% componentDemo "alert" %}
variant: warning
title: Update Available
message: A new version is available. Update now to get the latest features.
withIcon: true
primaryAction: Update Now
secondaryAction: Remind Me Later
{% endcomponentDemo %}

## Alert Sizes

### Small

{% componentDemo "alert" %}
variant: info
message: This is a small alert.
size: sm
{% endcomponentDemo %}

### Medium (Default)

{% componentDemo "alert" %}
variant: info
message: This is a medium alert.
size: md
{% endcomponentDemo %}

### Large

{% componentDemo "alert" %}
variant: info
message: This is a large alert.
size: lg
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive alert demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "alert" %}
variant: success
title: Success
message: Your changes have been saved successfully.
withIcon: true
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `variant`: info, success, warning, error
- `title`: Alert title text (optional)
- `message`: Alert message text
- `color`: blue, green, red, yellow (custom colors)
- `size`: sm, md, lg
- `withIcon`: true/false (show icon)
- `withCloseButton`: true/false (show close button)
- `primaryAction`: Primary action button text
- `secondaryAction`: Secondary action button text
