import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { FlatList } from 'react-native';

interface  Posts{
    id : number,
    title : String,
}


const DataFetchList = () => {

    const[data,setData] = useState<Posts[]>([])

    const[isLoading,setIsLoading] = useState(false);

        const fetchListOfPosts = async () =>{
        try{
            setIsLoading(true)
            const response = await fetch('https://jsonplaceholder.typicode.com/posts')
            const data : Posts[] = await response.json()

            if(data){
                setData(data)
            }else{
                setData([])
            }
            setIsLoading(false)

        }catch(e){
            console.error(e);
            
        }
    }


    useEffect(()=>{
        fetchListOfPosts()
    },[])

 const renderItem = ({item} : {item : Posts})=>(
    <View style={styles.items}> 
        <Text>
            {item.title}
        </Text>
    </View>
 )

  return (
    <View style={{justifyContent:'center'}}>
      <Text>DataFetchList</Text>
      {isLoading? ( <ActivityIndicator size={'large'} color={'blue'}/>):(<FlatList
      data={data}
      renderItem={renderItem}
        keyExtractor={item =>item.id.toString()}
      />)}
      
    </View>
  )
}


const styles = StyleSheet.create({
    items:{
        padding:10,
        margin:5,
        backgroundColor:'green',
        width:'80%',
        borderRadius:5,
        justifyContent:'center',

    }
})

export default DataFetchList
