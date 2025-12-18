# How to Debug `allowFontScaling` Errors

## Method 1: Check the Stack Trace in Error Screen

When the red error screen appears:
1. **Scroll down** to see the full stack trace
2. Look for file paths that show:
   - Component names (e.g., `NavHeader.tsx:34`)
   - Library names in `node_modules` (e.g., `react-native-paper/lib`)
   - The FIRST component/library in the stack is usually the culprit

## Method 2: Check Metro Bundler Terminal Output

The Metro bundler terminal shows detailed error information:
- Look for file paths in the error output
- Check which component was being rendered when the error occurred
- Errors will show the exact line number causing the issue

## Method 3: Enable Detailed Error Logging

Add this to your App.tsx or index.js to log errors:

```javascript
ErrorUtils.setGlobalHandler((error, isFatal) => {
  console.log('GLOBAL ERROR:', error);
  console.log('STACK TRACE:', error.stack);
  console.log('ERROR MESSAGE:', error.message);
});
```

## Method 4: Use React Native Debugger

1. Shake device → "Debug"
2. Open React Native Debugger
3. Check Console tab for detailed stack traces
4. Look at the call stack to identify the problematic component

## Method 5: Search Your Codebase

Search for components that use `allowFontScaling` or undefined style props:

```bash
# Find all uses of allowFontScaling
grep -r "allowFontScaling" app/

# Find Text components with potentially undefined styles
grep -r "style={props\." app/
```

## Method 6: Check Known Problematic Libraries

Common libraries that use `allowFontScaling`:
- `react-native-paper` (MaterialCommunityIcon, Checkbox, RadioButton)
- `react-native-vector-icons`
- `react-native-star-rating`

## Method 7: Temporary Console Logging

Add console logs to components that might be causing issues:

```typescript
// In component files
console.log('ComponentName rendered with style:', props.styleText);
```

## Method 8: Check the Error Message Details

The error message itself often contains clues:
- Look for module names in the error
- Check file paths mentioned in the error
- The component that's trying to access `allowFontScaling` is usually mentioned

