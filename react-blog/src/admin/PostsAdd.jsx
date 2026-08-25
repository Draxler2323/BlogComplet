import React, { createRef, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
// import { CKEditor } from '@ckeditor/ckeditor5-react';
// import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { ClassicEditor, Essentials, Paragraph, Bold, Italic, List } from 'ckeditor5';

import 'ckeditor5/ckeditor5.css';
function PostsAdd() {
    const [formData, setFormData] = useState({
        cat_id: '', 
        titre: '', 
        contenu: '', 
        image: ""
    })
    const [rowData, setRowData]=useState([])
    // const handelChange = (e) => {
    //     setFormData({
    //         ...formData,
    //         [e.target.name]: e.target.value
    //     })

    // }
    // const handelChange = (e) => {
    //     const {value, name}= e.target;
    //     setFormData({...formData, [name]: value })

    // };
    const handelChange = (e) => {
        const { name, value } = e.target;
        setFormData({
          ...formData,
          [name]: value
        });
      };
      // 3. Custom handler specifically for CKEditor
  const handleEditorChange = (event, editor) => {
    const data = editor.getData();
    setFormData({
      ...formData,
      contenu: data // Explicitly target the content key
    });
  };
    //input file : permet d'attacher une image
    const handelFileChange = (e) => {
        const file = e.target.files[0];
        console.log(file);
        setFormData({...formData, image: file });

    }; 
    useEffect(() => {
        axios.get("http://localhost:8080/categorie")
         .then(response=>{
            setRowData(response.data)
             console.log(response.data)
         })
    }, [])
    const navigate=useNavigate()
    // const submithandle=(e)=>{
    //     e.preventDefault()
    //     axios.post("http://localhost:8080/poste/add",formData)
    //     .then(response=>{
    //        alert(response.data.message)
    //         console.log(response.data.message)
    //     })
         
    //     navigate("/admin/listeposts")
    // }
    const submithandle=(e)=>{
        e.preventDefault();
        axios.post("http://localhost:8080/poste/add",formData, {
            headers:{
                "Content-Type": "multipart/form-data", // Set content type for FormData
            },
        }).then(response=>{
           alert(response.data.message)
            console.log(response.data.message)
            setFormData({
                titre:"",
                contenu:"",
                cat_id:"",
                image:"",
            });
        }).catch((error)=>{
            console.log("Error in post data" + error.message);
        });
         
        navigate("/admin/posts")
    }
    
    return (
  
            <div className="row  justify-content-center mt-3">
                <div className="col-md-6 col-md-offset-3">
                    <form>
                      
                        <div className="form-group mb-4">
                            <label htmlFor="titre">Poste Cat</label>
                            <select name="cat_id"  className="form-control"
                            onChange={handelChange} >
                            <option value="">Selectionnez</option>
                            {
                                rowData.map((item,index)=>(
                                    <option key={index} value={item.id}>{item.cat_nom}</option>
                                        
                                ))
                            }

                        </select>

                        </div>
                        <div className="form-group mb-4">
                            <label htmlFor="titre">Poste titre</label>
                           
                            <input  className="form-control"
                                name="titre"
                                value={formData.titre}
                                onChange={handelChange} />

                           

                        </div>
                        <div className="form-group mb-4">
                            <label htmlFor="titre">Poste contenu</label>
                            <CKEditor
            editor={ ClassicEditor }
            config={ {
              licenseKey: 'GPL', // Required in CKEditor 5 v42+ for open-source usage
              plugins: [ Essentials, Paragraph, Bold, Italic ],
              toolbar: {
                items: [
                  'heading',
                  '|', // Adds a vertical separator line
                  'bold',
                  'italic',
                  'link',
                  'bulletedList',
                  'numberedList',
                  '|',
                  'outdent',
                  'indent',
                  '|',
                  'blockQuote',
                  'insertTable',
                  'undo',
                  'redo'
                ],
                shouldNotGroupWhenFull: true // Forces toolbar to wrap into multiple lines if screen is narrow
              },
            } }
            data={formData.contenu}
            onChange={handleEditorChange}
          />
                            {/* <textarea  className="form-control"
                                name="contenu"
                                value={formData.contenu}
                                onChange={handelChange}
                                cols="30" 
                                rows="10">

                            </textarea> */}
                            {/* <CKEditor
                    editor={ClassicEditor}
                    data={formData.contenu}
                    // 3. Adapt the CKEditor data to match your handleChange expectations
                    onChange={(event, editor) => {
                        const data = editor.getData();
                        handleChange({
                            target: {
                                name: 'contenu', // Must match the state key
                                value: data
                            }
                        });
                    }}
                /> */}
                        </div>
                        <div className="form-group mb-4">
                            <input type="file" name="image" onChange={handelFileChange}/>
                        </div>
                        <br/>
                        <br/>
                        <div className="form-group mb-3">
                            <button className="btn btn-primary" onClick={submithandle}>Creer</button>
                        </div>
                    </form>


                </div>
            </div>
         
    )
}

export default PostsAdd

