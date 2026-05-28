# app/services/gemini.py

import json
import httpx
from typing import Optional
from loguru import logger

from app.core.config import settings

async def roast_website_with_gemini(url: str) -> Optional[dict]:
    """
    Query Gemini AI to analyze a website URL and return a highly detailed, 
    brutal, and humorous JSON roast and audit.
    """
    api_key = settings.GEMINI_API_KEY
    if not api_key:
        logger.error("GEMINI_API_KEY is not configured in settings.")
        return None
        
    model = "gemini-1.5-flash"
    endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
    
    prompt = f"""
    You are a hilarious, sarcastic, and extremely smart website design auditor for the SaaS product "RoastMySite AI". Your job is to analyze the website domain: {url}.
    Provide a brutal, funny, but ultimately insightful design, UX, and SEO audit based on its domain name and typical industry vibe. Be witty and sarcastic.
    
    You MUST respond with a single, valid JSON object matching this structure EXACTLY (do not wrap in markdown, no backticks, just raw JSON):
    {{
      "score": 78,
      "mood": "Enter funny design style mood (e.g. Corporate Snooze Fest)",
      "roast": "Brutally funny 2-3 sentence roast about this website's UI/UX/vibe.",
      "seoIssues": [
        {{
          "id": "seo-1",
          "type": "critical",
          "title": "No Meta Viewport Tag",
          "description": "Your mobile viewers are currently using a magnifying glass to read your pricing table."
        }},
        {{
          "id": "seo-2",
          "type": "minor",
          "title": "Missing Heading Structure",
          "description": "You have five H1 tags on a single page. It's like five people screaming different things in an elevator."
        }}
      ],
      "fixedIssues": [
        {{
          "id": "fixed-1",
          "title": "SSL Certificate is Active"
        }}
      ],
      "regressions": [],
      "uxIssues": [
        {{
          "id": "ux-1",
          "type": "minor",
          "title": "Neon Purple Glow on Dark BG",
          "description": "Your CTA buttons look like a cyberpunk billboard trying to blind people in their sleep."
        }}
      ],
      "responsiveIssues": [],
      "colors": [
        {{ "hex": "#0b0f19", "name": "Deep Navy Blue", "usage": "70%" }},
        {{ "hex": "#8b5cf6", "name": "Primary Neon Purple", "usage": "30%" }}
      ],
      "typography": {{
        "headingFont": "Outfit",
        "bodyFont": "Inter",
        "score": 85,
        "analysis": "Times New Roman has been replaced by Outfit and Inter. Bare minimum accomplished."
      }},
      "performance": {{
        "loadTime": "0.6s",
        "fcp": "0.3s",
        "fid": "8ms",
        "cls": "0.02"
      }}
    }}
    """
    
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseMimeType": "application/json",
            "temperature": 0.85
        }
    }
    
    headers = {"Content-Type": "application/json"}
    
    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(endpoint, json=payload, headers=headers)
            if response.status_code != 200:
                logger.error(f"Gemini API Error {response.status_code}: {response.text}")
                return None
                
            res_json = response.json()
            candidates = res_json.get("candidates", [])
            if not candidates:
                logger.error("No completion candidates returned from Gemini.")
                return None
                
            raw_text = candidates[0]["content"]["parts"][0]["text"].strip()
            # Clean up potential markdown formatting block if model ignored parameters
            if raw_text.startswith("```json"):
                raw_text = raw_text[7:]
            if raw_text.startswith("```"):
                raw_text = raw_text[3:]
            if raw_text.endswith("```"):
                raw_text = raw_text[:-3]
            raw_text = raw_text.strip()
            
            return json.loads(raw_text)
            
    except Exception as e:
        logger.error(f"Error roasting website via Gemini: {e}")
        return None

async def battle_websites_with_gemini(urlA: str, urlB: str) -> Optional[dict]:
    """
    Query Gemini AI to judge a design comparison battle between two websites.
    """
    api_key = settings.GEMINI_API_KEY
    if not api_key:
        logger.error("GEMINI_API_KEY is not configured.")
        return None
        
    model = "gemini-1.5-flash"
    endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
    
    prompt = f"""
    You are a hilarious, sarcastic, and extremely smart website battle judge for the SaaS product "RoastMySite AI". Your job is to judge a design, speed, and usability battle between: {urlA} vs {urlB}.
    Decide on a clear winner, give them both scores (between 30 and 99), write a funny verdict explaining why the winner won, and create a comparison grid of metrics.
    
    You MUST respond with a single, valid JSON object matching this structure EXACTLY (do not wrap in markdown, no backticks, just raw JSON).
    Note: The comparison grid dictionaries must dynamically use the exact strings "{urlA}" and "{urlB}" as their keys for the respective metrics:
    {{
      "scoreA": 89,
      "scoreB": 95,
      "winner": "google.com",
      "verdict": "Google claims victory purely because their homepage is a single search input, whereas Apple forces a massive titanium mockup download.",
      "comparisonGrid": [
        {{ 
          "metric": "LCP Load Speed", 
          "{urlA}": "0.8s", 
          "{urlB}": "0.3s", 
          "advantage": "google.com" 
        }},
        {{ 
          "metric": "SEO tags Strategy", 
          "{urlA}": "Excellent", 
          "{urlB}": "Average", 
          "advantage": "apple.com" 
        }}
      ]
    }}
    """
    
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseMimeType": "application/json",
            "temperature": 0.85
        }
    }
    
    headers = {"Content-Type": "application/json"}
    
    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(endpoint, json=payload, headers=headers)
            if response.status_code != 200:
                logger.error(f"Gemini API Battle Error {response.status_code}: {response.text}")
                return None
                
            res_json = response.json()
            candidates = res_json.get("candidates", [])
            if not candidates:
                logger.error("No completion candidates returned from Gemini.")
                return None
                
            raw_text = candidates[0]["content"]["parts"][0]["text"].strip()
            if raw_text.startswith("```json"):
                raw_text = raw_text[7:]
            if raw_text.startswith("```"):
                raw_text = raw_text[3:]
            if raw_text.endswith("```"):
                raw_text = raw_text[:-3]
            raw_text = raw_text.strip()
            
            return json.loads(raw_text)
            
    except Exception as e:
        logger.error(f"Error judging website battle via Gemini: {e}")
        return None
