# React

React is a library

multipage application

# Virtual Dom

React will interact with virtual DOM

## Diff algorythm

compares old and new virtual dom

```mermaid

Reconcilation Processes

old_virtual_dom-->descarded/and copy the updated dom.
new_virtual_dom
update -> real_dom
```

## Vite

Vite is a modern build tool

uses rooldown bundler



# REACT PROPS( PROPERTIES )

Props is a special keyword in  react whit stans for properties and is being used for passing the data from 1 component to other.

Props are used when we are tranfering the data from paren to child component and they fillow unidirectional data flow but we can achive communication form parent to childand child to parent by using callback function.

We can send any type of data in the props from parent to child component.

default props work similar to default paremeter

if we are not passing data from parent to child component; the defaults props will be accepted.


> Prop is an immutable object which is passed from parent component to child component.. ie. unidirectional