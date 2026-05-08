// == : 값만 비교
// === : 값과 타입 두개 비교
// 같은 것만 붙일 때 등호 세개 붙이는게 가장 안전
console.log(5 == '5')
console.log(5 === '5')
console.log(5 !== '5')
console.log(3 >= 5)

// 삼항연산
console.log(10 > 0? '크다' : '작다')

// 단축 평가(***)
console.log(true || '아이브');
console.log(false || '아이브');
console.log(true && '아이브');
console.log(false && '아이브');

let x = (3 > 4);
console.log(x)
console.log(x || '작다')
console.log(true && true && '뉴진스')
console.log(true && false && '뉴진스')

// 값이 없으면 기본 값을 사용하도록
let input = '홍길동';
const userName = input || '익명';
console.log(userName)

// null 병합 연산자
console.log('-------------------------')
let name;
console.log(name) 
// ?? : name이 null or undefinde 아니면 출력, null 이면 다음 것 출력
name = name ?? '안유진';
console.log(name)
