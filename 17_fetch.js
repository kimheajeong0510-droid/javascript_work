// 외부 API를 호출하는 자바스크립트 기본 함수
// 1. fetch : promise
fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
.then((response) => {
  // 전달 받은 결과를 text로 변환 -> promise
  // return response.text();
  // JSON 타입으로 받은 데이터를 자바스크립트의 object로 변환
  // json()
 return response.json();
})
.then((data) => {
console.log(data)
})
.catch((err) => {
  console.log('Error!!')
})
.finally(()=>{
  console.log("데이터를 다 가져왔어요")
})
console.log('데이터를 다 받고 실행하고 싶어요')