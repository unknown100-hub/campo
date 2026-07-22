//after signing in i want to be redirected to the dashboard page
import { useState } from 'react'
import '../components/loginpage.css'
import { useNavigate } from 'react-router-dom'

/**
 * Campus Connect — sign-in page
 *
 * Visual concept: an index card pinned to a corkboard, the way campus
 * bulletin boards have always worked — this is just the digital version.
 *
 * Wire this up by replacing handleSubmit with your real auth call
 * (fetch, Supabase, NextAuth, whatever your backend expects).
 */
export default function DashboardPage({ onSubmit, onGoogleSignIn, onSsoSignIn }) {
    
    return (
        <>
        <div className="cc-page">
            <div className="cc-board-decor" aria-hidden="true">
                <div className="cc-flyer cc-flyer--1">
                    <div className="cc-flyer-line" style={{ width: '80%' }} />
                    <div className="cc-flyer-line" style={{ width: '60%' }} />
                </div>
            </div>
        </div>
        </>
    )
};
