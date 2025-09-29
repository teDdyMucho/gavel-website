# Background Implementation Guide

This guide explains how to implement the new blue and red background styles in your Power of Attorney form website.

## Available Background Options

I've created several background options based on your blue and red color palette:

1. **Gradient Background** - Smooth gradient from blue to red
2. **Split Background** - Diagonal split between blue and red
3. **Soft Gradient** - Softer gradient with slight transparency
4. **Striped Pattern** - Alternating blue and red stripes
5. **Radial Gradient** - Circular gradient from blue to red
6. **Wave Pattern** - Blue background with red wave pattern
7. **Subtle Texture** - Blue background with subtle red dot texture
8. **Angle Gradient** - Modern angled split between blue and red

## How to View the Background Options

1. Open `background-demo.html` in your browser to see all available background options
2. Click on any of the "View Full Page" options to see how they look in a full-page context
3. Use the "Toggle Dark Mode" button to see how they adapt to dark mode

## How to Implement in Your Application

### Option 1: Apply to the entire page

To apply a background to your entire application, add one of the background classes to your root element (typically the `body` or a main container div):

```jsx
// In your App.tsx or main layout component
return (
  <div className="bg-gradient-primary bg-full-page">
    {/* Your app content */}
  </div>
);
```

### Option 2: Apply to specific sections

You can also apply these backgrounds to specific sections of your application:

```jsx
// In a specific component
return (
  <section className="bg-angle">
    <h2>Section Title</h2>
    <p>Section content...</p>
  </section>
);
```

### Option 3: Use with content overlay

For better readability, you can use the content overlay class with the backgrounds:

```jsx
// In your component
return (
  <div className="bg-gradient-primary">
    <div className="content-overlay">
      {/* Your form or content */}
    </div>
  </div>
);
```

## Implementation in the Power of Attorney Form

For your multi-step form wizard, here are some recommended implementations:

### 1. Background for the entire application

```jsx
// In App.tsx
return (
  <div className="bg-texture bg-full-page">
    <ThemeProvider>
      <FormWizard />
    </ThemeProvider>
  </div>
);
```

### 2. Different background for each step

```jsx
// In FormWizard.tsx
return (
  <div className={`bg-full-page ${
    currentStep === 0 ? 'bg-gradient-primary' :
    currentStep === 1 ? 'bg-angle' :
    currentStep === 2 ? 'bg-texture' :
    'bg-soft-gradient'
  }`}>
    {/* Step content */}
  </div>
);
```

### 3. Background with form overlay

```jsx
// In FormWizard.tsx
return (
  <div className="bg-gradient-primary bg-full-page">
    <div className="container">
      <div className="content-overlay">
        {/* Form content */}
      </div>
    </div>
  </div>
);
```

## Dark Mode Support

All backgrounds have dark mode variants that automatically apply when the `.dark` class is added to your HTML or body element. This works seamlessly with your existing dark mode toggle functionality.

## Customizing Backgrounds

If you want to customize any of these backgrounds, you can edit the `src/background.css` file. Each background is defined with CSS variables that reference your color palette, so they will automatically update if you change your primary colors.
