### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

Ans: getElementById() is used to select a single HTML element using its id attribute. Since an id should be unique in a webpage, this method always returns only one element.getElementsByClassName() is used to select elements that share the same class name. Unlike getElementById(), it can return multiple elements.querySelector() is a more flexible method because it uses CSS selectors to find elements. It returns only the first element that matches the selector.querySelectorAll() also uses CSS selectors, but instead of returning just the first match, it returns all matching elements.

### 2. How do you create and insert a new element into the DOM?

Ans: To create and insert a new element into the DOM, JavaScript uses three main steps: create the element, add content, and insert it into the document. First, create the element using document.createElement(). Then add text or attributes using innerText, textContent, or innerHTML. Finally, insert the element into the webpage using methods like appendChild() or append() with a parent element. For example, you can create a paragraph and add it to a div by creating the element, setting its text, and then appending it to the desired parent element in the DOM.

### 3. What is Event Bubbling? And how does it work?

Ans: Event Bubbling is a process in JavaScript where an event starts from the target element and then moves up to its parent elements in the DOM.For example, if you click a button inside a div, the event first runs on the button, then on the div, and then on the body. This upward movement of the event is called event bubbling.

### 4. What is Event Delegation in JavaScript? Why is it useful?

Ans: Event Delegation is a technique where you add one event listener to a parent element to handle events for its child elements.
It works because of event bubbling, where the event moves from the child to the parent.Why it is useful: It improves performance, reduces multiple event listeners, and works for dynamically added elements.

### 5. What is the difference between preventDefault() and stopPropagation() methods?

Ans: preventDefault() stops the default behavior of an element, while stopPropagation() stops the event from moving to parent elements.