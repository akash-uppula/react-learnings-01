# React Fundamentals Notes

## Topics Covered

* Component Basics
* Functional Components
* JSX
* Props
* State
* Props vs State
* Conditional Rendering
* Composition

---

# 1. Component Basics

## What is a Component?

A component is a reusable piece of UI (User Interface).

Instead of writing the entire application in one file, React allows us to split the UI into smaller reusable pieces called components.

### Example

```jsx
function Welcome() {
  return <h1>Welcome to React</h1>;
}
```

This `Welcome` component can be reused anywhere in the application.

### Why Components?

* Reusability
* Better code organization
* Easier maintenance
* Improved readability

### Real World Example

A website can be divided into:

```txt
App
│
├── Navbar
├── Hero Section
├── Product Cards
├── Testimonials
└── Footer
```

Each section can be a separate component.

---

# 2. Functional Components

## What is a Functional Component?

A Functional Component is simply a JavaScript function that returns JSX.

### Modern Syntax (Recommended)

```jsx
const Welcome = () => {
  return <h1>Hello React</h1>;
};

export default Welcome;
```

### Usage

```jsx
import Welcome from "./Welcome";

const App = () => {
  return (
    <div>
      <Welcome />
    </div>
  );
};
```

### Rules

### Component Names Must Start With Capital Letter

✅ Correct

```jsx
const Welcome = () => {
  return <h1>Hello</h1>;
};
```

❌ Incorrect

```jsx
const welcome = () => {
  return <h1>Hello</h1>;
};
```

### Components Must Return JSX

```jsx
const Welcome = () => {
  return <h1>Hello React</h1>;
};
```

---

# 3. JSX

## What is JSX?

JSX stands for JavaScript XML.

It allows us to write HTML-like code inside JavaScript.

### Example

```jsx
const element = <h1>Hello React</h1>;
```

JSX looks like HTML but is actually JavaScript.

---

## Without JSX

```js
React.createElement(
  "h1",
  null,
  "Hello React"
);
```

---

## With JSX

```jsx
<h1>Hello React</h1>
```

Much cleaner and easier to read.

---

## JSX Rules

### Rule 1: Single Parent Element

❌ Wrong

```jsx
return (
  <h1>Hello</h1>
  <p>World</p>
);
```

✅ Correct

```jsx
return (
  <div>
    <h1>Hello</h1>
    <p>World</p>
  </div>
);
```

Or use React Fragment

```jsx
return (
  <>
    <h1>Hello</h1>
    <p>World</p>
  </>
);
```

---

### Rule 2: Use className Instead of class

HTML

```html
<div class="box"></div>
```

JSX

```jsx
<div className="box"></div>
```

---

### Rule 3: JavaScript Inside Curly Braces

```jsx
const name = "Akash";

return <h1>Hello {name}</h1>;
```

Output

```txt
Hello Akash
```

---

### Expressions Inside JSX

```jsx
const age = 22;

return <h1>{age + 5}</h1>;
```

Output

```txt
27
```

---

# 4. Props

## What are Props?

Props (Properties) are used to pass data from Parent Component to Child Component.

### Parent Component

```jsx
<User name="Akash" />
```

### Child Component

```jsx
const User = (props) => {
  return <h1>{props.name}</h1>;
};
```

Output

```txt
Akash
```

---

## Destructuring Props

Instead of

```jsx
const User = (props) => {
  return <h1>{props.name}</h1>;
};
```

Use

```jsx
const User = ({ name }) => {
  return <h1>{name}</h1>;
};
```

---

## Multiple Props

```jsx
<User
  name="Akash"
  age={22}
  city="Warangal"
/>
```

```jsx
const User = ({
  name,
  age,
  city
}) => {
  return (
    <>
      <h2>{name}</h2>
      <p>{age}</p>
      <p>{city}</p>
    </>
  );
};
```

---

# 5. State

## What is State?

State is React's built-in way to store changing data inside a component.

State is managed using the `useState` Hook.

### Import

```jsx
import { useState } from "react";
```

---

## Syntax

```jsx
const [state, setState] =
  useState(initialValue);
```

Example

```jsx
const [count, setCount] =
  useState(0);
```

Meaning:

```txt
count = current value

setCount = function used to update value

0 = initial value
```

---

## Counter Example

```jsx
import { useState } from "react";

const Counter = () => {
  const [count, setCount] =
    useState(0);

  return (
    <>
      <h1>{count}</h1>

      <button
        onClick={() =>
          setCount(count + 1)
        }
      >
        Increment
      </button>
    </>
  );
};

export default Counter;
```

---

## State Flow

Initial

```txt
count = 0
```

Button Click

```jsx
setCount(1);
```

React Re-renders Component

New Value

```txt
count = 1
```

---

# 6. Props vs State

This is a very common interview question.

| Props                       | State                         |
| --------------------------- | ----------------------------- |
| Passed from Parent          | Managed inside Component      |
| Read Only                   | Can Change                    |
| External Data               | Internal Data                 |
| Used for Communication      | Used for Dynamic Data         |
| Cannot be Modified Directly | Updated using Setter Function |

---

## Props Example

```jsx
<User name="Akash" />
```

Data comes from parent.

---

## State Example

```jsx
const [count, setCount] =
  useState(0);
```

Component owns and manages this data.

---

## Easy Memory Trick

### Props

```txt
Parent Gives Data
```

### State

```txt
Component Owns Data
```

---

# 7. Conditional Rendering

## What is Conditional Rendering?

Showing different UI based on a condition.

---

## Using && Operator

```jsx
{
  isLoggedIn && (
    <h1>Welcome User</h1>
  );
}
```

If `isLoggedIn` is true:

```txt
Welcome User
```

---

## Using Ternary Operator

```jsx
{
  isLoggedIn ? (
    <h1>Welcome</h1>
  ) : (
    <h1>Please Login</h1>
  );
}
```

Output

```txt
Welcome
```

or

```txt
Please Login
```

---

## Example

```jsx
const App = () => {
  const isLoggedIn = true;

  return (
    <>
      {isLoggedIn ? (
        <h1>Dashboard</h1>
      ) : (
        <h1>Login</h1>
      )}
    </>
  );
};
```

---

# 8. Composition

## What is Composition?

Composition means building complex components using smaller reusable components.

Instead of inheritance, React prefers composition.

---

## children Prop

Everything inside a component's opening and closing tags becomes the `children` prop.

### Card Component

```jsx
const Card = ({ children }) => {
  return (
    <div className="card">
      {children}
    </div>
  );
};

export default Card;
```

---

### Usage

```jsx
<Card>
  <h2>React Course</h2>
  <p>Learn React Fundamentals</p>
</Card>
```

Output

```txt
-------------------------
React Course
Learn React Fundamentals
-------------------------
```

---

### What Happens Internally?

```jsx
<Card>
  <h2>Hello</h2>
</Card>
```

Becomes

```jsx
<Card
  children={<h2>Hello</h2>}
/>
```

React automatically passes everything between tags as `children`.

---

# Quick Revision

## Functional Component

```jsx
const Welcome = () => {
  return <h1>Hello</h1>;
};
```

Reusable UI block.

---

## JSX

```jsx
<h1>Hello React</h1>
```

HTML-like syntax inside JavaScript.

---

## Props

```jsx
<User name="Akash" />
```

Parent → Child Communication.

---

## State

```jsx
const [count, setCount] =
  useState(0);
```

Component's own changing data.

---

## Conditional Rendering

```jsx
{
  isLoggedIn
    ? <Home />
    : <Login />;
}
```

Render UI based on conditions.

---

## Composition

```jsx
<Card>
  <h1>Hello</h1>
</Card>
```

Building larger components from smaller components.

---

# React Native Connection

The concepts remain exactly the same in React Native.

### React Web

```jsx
<div>
  <h1>Hello</h1>
</div>
```

### React Native

```jsx
<View>
  <Text>Hello</Text>
</View>
```

The UI elements change, but:

* Components ✅
* JSX ✅
* Props ✅
* State ✅
* Conditional Rendering ✅
* Composition ✅

work exactly the same in both React and React Native.
