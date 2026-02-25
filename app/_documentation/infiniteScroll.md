so basically to implement the infinity scroll we will be fetching the data on the last element, whenever the last element comes in the view, we will trigger the api call

we will have 2 states 1. is data 2. is page Number

we will have a ref named lastImageRef
it will track the last image, and whenever the last image comes in view we will update the page number

we will have a useEffect calling the data, with page number in its dependency array, so whenever page number change, the fetch will be called again and we will get new data 

## important
whenever we will get new data, we will not set it directly as it will remove the old data, we will use the spread operator and through that we will spread the old + new data and set it 
`setData((prev) => [...prev, ...newData]);`

we should calculate the last image, through css
`const lastImage = document.querySelector(".postimage:last-child");`

we will check if the last image is not on the view yet we will make the observer.observe last image
`if (!lastImage) return;
    observer.observe(lastImage);`

we will have a observer coming from new `intersectionObserver`
which takes a call back function and in that we have a `entries[0].isIntersecting` if is intersecting is true, we will make the observer unobserve last image, because it is already in the view 
`observer.unobserve(lastImage);`

and in the same call back function we will change the page Number
