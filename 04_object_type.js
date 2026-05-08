const color = {
red : '빨강',
orange : '주황',
yellow : '노랑',
} // object -> 이중 따옴표 안 붙음
console.log(typeof color)
console.log(color)
console.log('-------------------')
console.log(color.orange)
console.log(color['yellow'])

/**
 * {
 * "red" : "빨강",
 * "orange" : "주황",
 * "yellow" : "노랑",
 * "age" : 20
 * } --> json(JavaScript Object Notation) : 문자 -> 이중 따옴표 붙음.
 * 클라이언트 <-> 서버 요청을 주고 받을 때 사용
 */