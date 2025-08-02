❌ Bad Code:

```javascript
function sum() {
  return a + b;
}
```

🔍 Issues:

- ❌ The function `sum` relies on variables `a` and `b` that are not defined within its scope or passed as arguments.
  This makes the function's behavior unpredictable and dependent on the global scope, which is bad practice.
- ❌ There are no input parameters defined for the `sum` function, limiting its reusability.

✅ Recommended Fix:

```javascript
function sum(a, b) {
  return a + b;
}
```

💡 Improvements:

- ✔ The function now accepts `a` and `b` as parameters, making it self-contained and predictable.
- ✔ The function returns the sum of the two input parameters.

Final Note:
Functions should ideally be self-contained units that operate on input parameters. Avoid relying on global variables
within functions to ensure predictability and maintainability.
