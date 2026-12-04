import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function cleanTextForSpeech(text: string): string {
  return text
    .replace(/\*\*/g, '') // Remove bold markdown
    .replace(/\*/g, '') // Remove asterisks
    .replace(/•/g, ' ') // Replace bullet points with space
    .replace(/⚠️/g, 'Warning ') // Replace warning emoji
    .replace(/🚨/g, 'Emergency ') // Replace emergency emoji
    .replace(/🍎/g, 'Diet ') // Replace diet emoji
    .replace(/~/g, '') // Remove tilde
    .replace(/>/g, '') // Remove greater than
    .replace(/\(/g, ' ') // Replace opening parenthesis with space
    .replace(/\)/g, ' ') // Replace closing parenthesis with space
    .replace(/\[/g, ' ') // Replace opening bracket with space
    .replace(/\]/g, ' ') // Replace closing bracket with space
    .replace(/\{/g, ' ') // Replace opening brace with space
    .replace(/\}/g, ' ') // Replace closing brace with space
    .replace(/\|/g, ' ') // Replace pipe with space
    .replace(/\\/g, ' ') // Replace backslash with space
    .replace(/\//g, ' ') // Replace forward slash with space
    .replace(/:/g, ' ') // Replace colon with space
    .replace(/;/g, ' ') // Replace semicolon with space
    .replace(/"/g, ' ') // Replace quotes with space
    .replace(/'/g, ' ') // Replace single quotes with space
    .replace(/#/g, ' ') // Remove hash
    .replace(/@/g, ' ') // Remove at symbol
    .replace(/\$/g, ' ') // Remove dollar sign
    .replace(/%/g, ' percent ') // Replace percent
    .replace(/\^/g, ' ') // Remove caret
    .replace(/&/g, ' and ') // Replace ampersand with and
    .replace(/\+/g, ' plus ') // Replace plus
    .replace(/=/g, ' equals ') // Replace equals
    .replace(/_/g, ' ') // Replace underscore with space
    .replace(/`/g, '') // Remove backticks
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .trim();
}
