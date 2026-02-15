import fs from 'node:fs';

import sql from 'better-sqlite3';
import slugify from 'slugify';
import xss from 'xss';
import { redirect } from 'next/navigation';

const db = sql('meals.db');

export async function getMeals(){
    await new Promise((resolve)=>setTimeout(resolve,1000));
    // throw new Error('Unable to fetch the meals. Please try again later!')
    return db.prepare('SELECT * FROM meals').all();
}

export function getMeal(meal){
    return db.prepare('SELECT * FROM meals WHERE slug = ?').get(meal)
}

export async function saveMeal(meal){
    meal.slug = slugify(meal.title,{lower:true});
    meal.instructions = xss(meal.instructions);
    const extension = meal.image.name.split('.').pop();
    const fileName = `${meal.slug}.${extension}`;
    const writeStream = fs.createWriteStream(`public/images/${fileName}`);
    const bufferedImage = await meal.image.arrayBuffer();
    writeStream.write(Buffer.from(bufferedImage),(error)=>{
        if(error){
            throw new Error('Saving image failed!')
        }
    });
    meal.image = `/images/${fileName}`;
    db.prepare(`INSERT into meals
        (title,slug,instructions,creator,creator_email,summary,image) values(
         @title,@slug,@instructions,@creator,@creator_email,@summary,@image)`).run(meal);
    redirect('/meals');
}