'use client';

import { useRef, useState } from 'react';
import classes from './ImagePicker.module.css';
import Image from 'next/image';

export default function ImagePicker({name, label}){
    const imageInputRef = useRef();
    const [pickedImage, setPickedImage] = useState();

    function handleImageChange(event){
        const file= event.target.files[0];
        // console.log(event.target.files);
        if(!file){
            setPickedImage(null);
            return;
        }
        const fileReader = new FileReader();
        fileReader.onload = ()=>{
            // console.log(fileReader.result)
            setPickedImage(fileReader.result);
        }
        // console.log(pickedImage);
        fileReader.readAsDataURL(file);
    }

    function handlePickClick(){
        imageInputRef.current.click()
    }
    return <div className={classes.picker}>
        <label htmlFor={name}>{label}</label>
        <div className={classes.controls}>
            <div className={classes.preview}>
                {!pickedImage && <p>No image selected yet.</p>}
                {pickedImage && <Image src={pickedImage} alt="User picked image" fill/>}
            </div>
            <input className={classes.input} type='file' id={name} name={name} accept="image/png image/jpeg" ref={imageInputRef} onChange={handleImageChange} required/>
            <button className={classes.button} type="button" onClick={handlePickClick}>PICK AN IMAGE</button>
        </div>
    </div>
}