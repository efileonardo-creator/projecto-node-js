 // products.model.js 
  import { db } from '../data/data.js'; 
  import { 
      collection, 
      getDocs, 
      getDoc, 
      addDoc, 
      deleteDoc, 
      doc 
  } from 'firebase/firestore'; 
 
  const productsCollection = collection(db, 'productos'); 
  
  // Método para buscar un producto por su ID 
  export async function getProductById(id) { 
    const productDoc = await getDoc(doc(productsCollection, id)); 
    if (productDoc.exists()) { 
        return productDoc.data(); 
    } else { 
        return null; 
    } 
  }; 
 
  // Método para obtener todos los productos 
  export async function getAllProducts() { 
    const querySnapshot = await getDocs(productsCollection); 
    const products = []; 
    querySnapshot.forEach((doc) => { 
        products.push({ id: doc.id, ...doc.data() }); 
    }); 
    return products; 
  }; 
 
  // Método para guardar un producto en Firestore 
  export async function createProduct(product) { 
    console.log('Guardando producto en Firestore:', product);
    await addDoc(productsCollection, product); 
  }; 
 
  // Método para eliminar un producto por su ID 
  export async function deleteProduct(id) { 
    console.log(`Eliminando producto con ID ${id} de Firestore`);
    await deleteDoc(doc(productsCollection, id)); 
    console.log(`Producto con ID ${id} eliminado de Firestore`);
  };