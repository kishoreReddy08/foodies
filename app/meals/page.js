import Link from "next/link";
import classes from './page.module.css';
import MealsGrid from "./meals-grid";
import { getMeals } from "@/lib/dbmeals";
import { Suspense } from "react";
import MealsLoading from "./loading-out";

export const metadata = {
    title: "All Meals",
    descriptions: "Delicious meals, shared by our vibrant community"
}

async function FetchMeals(){
    const meals = await getMeals();
    return <main className={classes.main}><MealsGrid meals={meals}/></main>
    
}

export default async function Meals(){
    return <>
    <header className={classes.header}>
        <h1>Delicious meals, created by <span className={classes.highlight}>by you</span></h1>
        <p>Choose your favourite recipe and cook it by yourself. It is easy!</p>
        <p className={classes.cta}><Link href="/meals/share">Share your favourite recipe</Link></p>
    </header>
    <Suspense fallback={<MealsLoading/>}>
        <FetchMeals/>
    </Suspense>
    </>
}