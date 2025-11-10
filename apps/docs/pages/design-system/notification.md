---
layout: layouts/base.njk
title: Notification
description: Toast-style notification component for temporary feedback messages
permalink: /design-system/notification/
category: Feedback
componentType: notification
navOrder: 20
navLabel: Notification
tags:
  - component
  - feedback
  - notification
  - toast
  - message
  - snackbar
templateEngineOverride: njk, md
---

# Notification

Notification components display temporary toast-style messages to provide feedback about user actions. The ClearCo UI library provides a comprehensive Notification component with multiple variants and positions.

## Notification Variants

### Info Notification

{% componentDemo "notification" %}
variant: info
title: Information
message: This is an informational notification.
{% endcomponentDemo %}

### Success Notification

{% componentDemo "notification" %}
variant: success
title: Success
message: Your changes have been saved successfully.
{% endcomponentDemo %}

### Warning Notification

{% componentDemo "notification" %}
variant: warning
title: Warning
message: Please review your input before proceeding.
{% endcomponentDemo %}

### Error Notification

{% componentDemo "notification" %}
variant: error
title: Error
message: An error occurred while processing your request.
{% endcomponentDemo %}

## Notification Without Title

{% componentDemo "notification" %}
variant: success
message: Item added to cart
{% endcomponentDemo %}

## Notification with Icon

{% componentDemo "notification" %}
variant: success
title: Upload Complete
message: Your file has been uploaded successfully.
withIcon: true
{% endcomponentDemo %}

## Auto-dismiss Notification

{% componentDemo "notification" %}
variant: info
title: Auto-dismiss
message: This notification will auto-dismiss after 5 seconds.
autoClose: 5000
{% endcomponentDemo %}

## Notification Positions

### Top Right (Default)

{% componentDemo "notification" %}
variant: info
message: Top right notification
position: top-right
{% endcomponentDemo %}

### Top Left

{% componentDemo "notification" %}
variant: info
message: Top left notification
position: top-left
{% endcomponentDemo %}

### Top Center

{% componentDemo "notification" %}
variant: info
message: Top center notification
position: top-center
{% endcomponentDemo %}

### Bottom Right

{% componentDemo "notification" %}
variant: success
message: Bottom right notification
position: bottom-right
{% endcomponentDemo %}

### Bottom Left

{% componentDemo "notification" %}
variant: success
message: Bottom left notification
position: bottom-left
{% endcomponentDemo %}

### Bottom Center

{% componentDemo "notification" %}
variant: success
message: Bottom center notification
position: bottom-center
{% endcomponentDemo %}

## Notification with Action

{% componentDemo "notification" %}
variant: info
title: New Message
message: You have a new message from John
withIcon: true
actionLabel: View
{% endcomponentDemo %}

## Closable Notification

{% componentDemo "notification" %}
variant: warning
title: Update Available
message: A new version is available
withCloseButton: true
{% endcomponentDemo %}

## Notification with Loading

{% componentDemo "notification" %}
variant: info
title: Processing
message: Your request is being processed...
loading: true
{% endcomponentDemo %}

---

## Usage in Markdown

To add an interactive notification demo to your documentation, use the `componentDemo` shortcode:

```markdown
{% raw %}{% componentDemo "notification" %}
variant: success
title: Success
message: Your changes have been saved successfully.
withIcon: true
{% endcomponentDemo %}{% endraw %}
```

## Available Props

- `variant`: info, success, warning, error
- `title`: Notification title text (optional)
- `message`: Notification message text
- `position`: top-right, top-left, top-center, bottom-right, bottom-left, bottom-center
- `withIcon`: true/false (show icon)
- `withCloseButton`: true/false (show close button)
- `autoClose`: Number (milliseconds before auto-dismiss, false to disable)
- `actionLabel`: Action button text
- `loading`: true/false (show loading indicator)
