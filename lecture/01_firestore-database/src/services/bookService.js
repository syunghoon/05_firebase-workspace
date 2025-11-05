import { addDoc, collection, setDoc, doc } from "firebase/firestore";
import { db } from "../firebase/config.js";

console.log(db);
// 도서 관련 데이터 CRUD

// 새로운 문서 Document 추가
// async function addBook() {
// 자동 고유 ID 생성
//   const docRef = await addDoc(collection(db, "books"), {
//     title: "firebase의 모든 것",
//     author: "모닥불",
//     price: 1000,
//     createdAt: new Date(),
//   });

//   console.log("후에 진행할 작업");
//   console.log("추가 완료", docRef.id);
// }

// addBook();

// 2) 새로운 문서 추가 setDoc, doc
// const addBook = async () => {
//   // 직접 고유 ID 지정
//   await setDoc(doc(db, "books", "bk-001"), {
//     title: "테스트",
//     author: "김코딩",
//     price: 20000,
//     createAt: new Date(),
//   });
// };

// addBook();

// 3) 문서 조회 : 전체 문서 조회 (getDocs, collection)
// 전체 문서 조회 - 어떤 컬렉션 에서?
