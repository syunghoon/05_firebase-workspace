// 게시글 CRUD
//
//

import { db } from "../firebase/config.js";
import {
  collection,
  doc,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  getDoc,
  query,
  orderBy,
} from "firebase/firestore";

// 현재 서비스 컬렉션명 사웃화
const COLLECTION_NAME = "posts";

const createPost = async (postData) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...postData,
      createdAt: serverTimestamp(),
    });
    console.log("게시글이 생성되었습니다. ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.log("게시글 등록 오류");
    throw error;
  }
};

// 테스트 실행

const getPosts = async () => {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      orderBy("createdAt", "desc")
    );

    const querySnapshot = await getDocs(q);

    // const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));

    const posts = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    // 정렬 결과도 작성할 수 있다.

    return posts;
  } catch (error) {
    throw error;
  }
};

// console.log(await getPosts());

const getPost = async (postId) => {
  try {
    const docSnapShot = await getDoc(doc(db, COLLECTION_NAME, postId));
    if (!docSnapShot.exists()) {
      return null;
    }

    return {
      id: docSnapShot.id,
      ...docSnapShot.data(),
    };
  } catch (error) {
    throw error;
  }
};

// console.log(await getPost("9DxWvzO1dCoQX1yji3n0"));
// console.log(await getPost("12345"));

/**
 * 특정 게시글 수정하는 함수
 * @param {string} postId - 수정할 게시글 고유 ID
 * @param {Object} postData - 수정할 게시글 내용
 */
const updatePost = async (postId, postData) => {
  try {
    await updateDoc(doc(db, COLLECTION_NAME, postId), postData);
    console.log("게시글 수정 완료");
  } catch (error) {
    console.log("게시글 수정 오류", error);
    throw error;
  }
};

/**
 * 특정 게시글 수정하는 함수
 * @param {string} postId - 삭제할 게시글 고유 ID
 */
const deletePost = async (postId) => {
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, postId));
  } catch (error) {
    throw error;
  }
};

// deletePost("9DxWvzO1dCoQX1yji3n0");
// console.log(await getPosts());

export { createPost, getPosts, getPost, updatePost, deletePost };
