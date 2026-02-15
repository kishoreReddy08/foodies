import Image from 'next/image';
import classes from './page.module.css';
import { getMeal } from '@/lib/dbmeals';
import { notFound } from 'next/navigation';

export async function generateMetadata({params}){
    const meal = params.meal;
    const mealData = getMeal(meal);
    if(!mealData){
        notFound();
    }
    return {
        title:mealData.title,
        description:mealData.summary
    }
}

export default function MealDetailsPage({params}){
    const meal = params.meal;
    const mealData = getMeal(meal);
    // console.log(mealData);
    if(!mealData){
        notFound();
    }
    mealData.instructions = mealData.instructions.replace(/\n/g,'<br/>')
    return <>
        <header className={classes.header}>
            <div className={classes.image}>
                <Image src={mealData.image} alt={mealData.title} fill/>
            </div>
            <div className={classes.headerText}>
                <h1>{mealData.title}</h1>
                <p className={classes.creator}>by <a href={`mailto:${'EMAIL'}`}>{mealData.creator}</a></p>
                <p className={classes.summary}>{mealData.summary}</p>
            </div>
        </header>
        <main>
            <p className={classes.instructions} dangerouslySetInnerHTML={{
                __html:mealData.instructions,
            }}></p>
            {/* <p style={{ whiteSpace: "pre-line" }}>{mealData.instructions}</p> */}
        </main></>
}