# Cookies, web storage and IndexedDB

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q035 · What is IndexedDB](#q035)
- [Q036 · What is web storage](#q036)
- [Q038 · What is a Cookie](#q038)
- [Q039 · Why do you need a Cookie](#q039)
- [Q040 · What are the options in a cookie](#q040)
- [Q041 · How do you delete a cookie](#q041)
- [Q042 · What are the differences between cookie, local storage and session storage](#q042)
- [Q043 · What is the main difference between localStorage and sessionStorage](#q043)
- [Q044 · How do you access web storage](#q044)
- [Q045 · What are the methods available on session storage](#q045)
- [Q046 · What is a storage event and its event handler](#q046)
- [Q047 · Why do you need web storage](#q047)
- [Q048 · How do you check web storage browser support](#q048)

<a id="q035"></a>

## Q035 · What is IndexedDB

IndexedDB is a low-level API for client-side storage of larger amounts of structured data, including files/blobs. This API uses indexes to enable high-performance searches of this data.

[Back to contents](#contents)

<a id="q036"></a>

## Q036 · What is web storage

Web storage is an API that provides a mechanism by which browsers can store key/value pairs locally within the user's browser, in a much more intuitive fashion than using cookies. The web storage provides two mechanisms for storing data on the client.

1. **Local storage:** It stores data for current origin with no expiration date.
2. **Session storage:** It stores data for one session and the data is lost when the browser tab is closed.

[Back to contents](#contents)

<a id="q038"></a>

## Q038 · What is a Cookie

A cookie is a piece of data that is stored on your computer to be accessed by your browser. Cookies are saved as key/value pairs.
For example, you can create a cookie named username as below,

```javascript
document.cookie = "username=John";
```

![Screenshot](../images/cookie.png)

[Back to contents](#contents)

<a id="q039"></a>

## Q039 · Why do you need a Cookie

Cookies are used to remember information about the user profile(such as username). It basically involves two steps,

1. When a user visits a web page, the user profile can be stored in a cookie.
2. Next time the user visits the page, the cookie remembers the user profile.

[Back to contents](#contents)

<a id="q040"></a>

## Q040 · What are the options in a cookie

There are few below options available for a cookie,

1. By default, the cookie is deleted when the browser is closed but you can change this behavior by setting expiry date (in UTC time).

```javascript
document.cookie = "username=John; expires=Sat, 8 Jun 2019 12:00:00 UTC";
```

2. By default, the cookie belongs to a current page. But you can tell the browser what path the cookie belongs to using a path parameter.

```javascript
document.cookie = "username=John; path=/services";
```

[Back to contents](#contents)

<a id="q041"></a>

## Q041 · How do you delete a cookie

You can delete a cookie by setting the expiry date as a passed date. You don't need to specify a cookie value in this case.
For example, you can delete a username cookie in the current page as below.

```javascript
document.cookie =
  "username=; expires=Fri, 07 Jun 2019 00:00:00 UTC; path=/;";
```

**Note:** You should define the cookie path option to ensure that you delete the right cookie. Some browsers doesn't allow to delete a cookie unless you specify a path parameter.

[Back to contents](#contents)

<a id="q042"></a>

## Q042 · What are the differences between cookie, local storage and session storage

Below are some of the differences between cookie, local storage and session storage,

| Feature                           | Cookie                                                                                                              | Local storage         | Session storage     |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------- | --------------------- | ------------------- |
| Accessed on client or server side | Both server-side & client-side. The `set-cookie` HTTP response header is used by server inorder to send it to user. | client-side only      | client-side only    |
| Expiry                            | Manually configured using Expires option                                                                            | Forever until deleted | until tab is closed |
| SSL support                       | Supported                                                                                                           | Not supported         | Not supported       |
| Maximum data size                 | 4KB                                                                                                                 | 5 MB                  | 5MB                 |
| Accessible from                   | Any window                                                                                                          | Any window            | Same tab            |
| Sent with requests                | Yes                                                                                                                 | No                    | No                  |

[Back to contents](#contents)

<a id="q043"></a>

## Q043 · What is the main difference between localStorage and sessionStorage

LocalStorage is the same as SessionStorage but it persists the data even when the browser is closed and reopened(i.e it has no expiration time) whereas in sessionStorage data gets cleared when the page session ends.

[Back to contents](#contents)

<a id="q044"></a>

## Q044 · How do you access web storage

The Window object implements the `WindowLocalStorage` and `WindowSessionStorage` objects which has `localStorage`(window.localStorage) and `sessionStorage`(window.sessionStorage) properties respectively. These properties create an instance of the Storage object, through which data items can be set, retrieved and removed for a specific domain and storage type (session or local).
For example, you can read and write on local storage objects as below

```javascript
localStorage.setItem("logo", document.getElementById("logo").value);
localStorage.getItem("logo");
```

[Back to contents](#contents)

<a id="q045"></a>

## Q045 · What are the methods available on session storage

The session storage provided methods for reading, writing and clearing the session data

```javascript
// Save data to sessionStorage
sessionStorage.setItem("key", "value");

// Get saved data from sessionStorage
let data = sessionStorage.getItem("key");

// Remove saved data from sessionStorage
sessionStorage.removeItem("key");

// Remove all saved data from sessionStorage
sessionStorage.clear();
```

[Back to contents](#contents)

<a id="q046"></a>

## Q046 · What is a storage event and its event handler

The StorageEvent is an event that fires when a storage area has been changed in the context of another document. Whereas onstorage property is an EventHandler for processing storage events.
The syntax would be as below

```javascript
window.onstorage = functionRef;
```

Let's take the example usage of onstorage event handler which logs the storage key and it's values

```javascript
window.onstorage = function (e) {
  console.log(
    "The " +
      e.key +
      " key has been changed from " +
      e.oldValue +
      " to " +
      e.newValue +
      "."
  );
};
```

[Back to contents](#contents)

<a id="q047"></a>

## Q047 · Why do you need web storage

Web storage is more secure, and large amounts of data can be stored locally, without affecting website performance. Also, the information is never transferred to the server. Hence this is a more recommended approach than Cookies.

[Back to contents](#contents)

<a id="q048"></a>

## Q048 · How do you check web storage browser support

You need to check browser support for localStorage and sessionStorage before using web storage,

```javascript
if (typeof Storage !== "undefined") {
  // Code for localStorage/sessionStorage.
} else {
  // Sorry! No Web Storage support..
}
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
