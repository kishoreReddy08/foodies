"use server";

import { redirect } from "next/navigation";
import { saveMeal } from "./dbmeals";

function isInvalidInput(data){
  return !data || data.trim() === ''; 
}

export async function shareMeal(prevState,fd) {
    const meal = {
      title: fd.get('title'),
      image: fd.get('image'),
      creator: fd.get('name'),
      creator_email: fd.get('email'),
      instructions: fd.get('instructions'),
      summary: fd.get('summary')
    }

    if(isInvalidInput(meal.title) || isInvalidInput(meal.creator) || isInvalidInput(meal.summary) || isInvalidInput(meal.instructions) || isInvalidInput(meal.creator_email) || !meal.creator_email.includes('@') || !meal.image || meal.image.size===0){
      return {message:"Invalid Input",meal}
    }
    await saveMeal(meal);
    redirect('/meals');
}