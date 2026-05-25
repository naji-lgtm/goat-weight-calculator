# 🐐 Goat Weight Calculator

A simple web application to estimate goat body weight using body measurements.

## Formula

The app uses the following formula to calculate goat weight:

```
Weight (kg) = (Heart Girth × HG × SHG) / 660
```

Where:
- **Heart Girth**: Circumference around the chest behind the front legs (cm)
- **HG**: Height at withers - from ground to the highest point of shoulders (cm)
- **SHG**: Body length - from shoulder to pin bone (cm)

## How to Use

1. **Open the Application**
   - Simply open `index.html` in any modern web browser
   - No installation or server required!

2. **Enter Measurements**
   - Measure your goat's heart girth in centimeters
   - Measure the height at withers in centimeters
   - Measure the body length in centimeters

3. **Calculate**
   - Click the "Calculate Weight" button
   - The estimated weight will be displayed in both kilograms and pounds

4. **Reset**
   - Click "Reset" to clear all fields and start over

## Measurement Tips

- Ensure the goat is standing calmly and square
- Use a flexible measuring tape
- Take measurements when the goat is not bloated
- For best accuracy, take multiple measurements and use the average

## Files Structure

```
goat-weight-calculator/
├── index.html      # Main HTML file with the user interface
├── styles.css      # Styling and layout
├── script.js       # Calculation logic and interactivity
└── README.md       # This file
```

## Features

✅ Simple and intuitive interface  
✅ Real-time calculation  
✅ Results in both kg and lbs  
✅ Input validation  
✅ Responsive design (works on mobile and desktop)  
✅ No internet connection required  

## Browser Compatibility

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## License

Free to use for personal and commercial purposes.

---

**Note**: This calculator provides an estimate. For precise weight measurements, use a livestock scale.