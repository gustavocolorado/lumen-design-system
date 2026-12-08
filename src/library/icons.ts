/*
 * What each icon of Lux is for. The uses are the ones of the inventory on the Icons page in Figma (read 2026-12-07).
 * A test fails if the product starts using an icon that is not listed here.
 */
import {
  AlertTriangle, ArrowRight, ArrowUpRight, BarChart3, Bell, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  ChevronUp, CircleAlert, CreditCard, Download, FileText, Home, Info, Lightbulb, Maximize2, Megaphone, Menu, Minimize2,
  Minus, Moon, MoreHorizontal, Pause, PencilLine, Play, Plus, Receipt, RotateCcw, Search, Settings, SquarePlay, Sun,
  Upload, Users, Wallet, X,
} from "lucide-react";
import { LumenMark } from "../components/atoms/LumenMark";
import type { IconComponent } from "../components/atoms/Icon";

export type IconUse = { name: string; icon: IconComponent; use: string };
export type IconGroup = { title: string; icons: IconUse[] };

export const iconGroups: IconGroup[] = [
  {
    title: "Navigation and sections",
    icons: [
      { name: "Home", icon: Home, use: "Dashboard entry in the side nav." },
      { name: "CreditCard", icon: CreditCard, use: "Cards section and the card payment method." },
      { name: "Receipt", icon: Receipt, use: "Payments and invoices." },
      { name: "Users", icon: Users, use: "Suppliers and people." },
      { name: "BarChart3", icon: BarChart3, use: "Reports and charts." },
      { name: "Wallet", icon: Wallet, use: "Balances and accounts." },
      { name: "Settings", icon: Settings, use: "The settings group in the side nav." },
      { name: "Menu", icon: Menu, use: "Opens the compact side nav on a phone." },
      { name: "Search", icon: Search, use: "Search field in the top bar." },
      { name: "Bell", icon: Bell, use: "Notifications. A red dot means there are new ones." },
    ],
  },
  {
    title: "Direction and opening",
    icons: [
      { name: "ChevronDown", icon: ChevronDown, use: "Opens a select or expands a group." },
      { name: "ChevronUp", icon: ChevronUp, use: "Collapses an open group." },
      { name: "ChevronLeft", icon: ChevronLeft, use: "Previous item." },
      { name: "ChevronRight", icon: ChevronRight, use: "Next item." },
      { name: "ArrowRight", icon: ArrowRight, use: "Continues or moves forward, at the end of a button label." },
      { name: "ArrowUpRight", icon: ArrowUpRight, use: "Opens detail. The corner action of the AI light card." },
      { name: "MoreHorizontal", icon: MoreHorizontal, use: "More actions for a row." },
    ],
  },
  {
    title: "Actions",
    icons: [
      { name: "Plus", icon: Plus, use: "Adds something; zooms in." },
      { name: "Minus", icon: Minus, use: "Removes or reduces; zooms out." },
      { name: "X", icon: X, use: "Closes an overlay or removes a file." },
      { name: "Check", icon: Check, use: "A completed step or a done item." },
      { name: "Download", icon: Download, use: "Downloads the file shown." },
      { name: "Upload", icon: Upload, use: "Attaches a file in FileUpload." },
      { name: "Play", icon: Play, use: "Resumes the rotating insights." },
      { name: "Pause", icon: Pause, use: "Pauses the rotating insights." },
      { name: "RotateCcw", icon: RotateCcw, use: "Tries again or resets a value." },
      { name: "Maximize2", icon: Maximize2, use: "Expands a chart." },
      { name: "Minimize2", icon: Minimize2, use: "Brings an expanded chart back." },
      { name: "SquarePlay", icon: SquarePlay, use: "Marks the playground of a component. Not available yet." },
    ],
  },
  {
    title: "Status and messages",
    icons: [
      { name: "Info", icon: Info, use: "Neutral and info alerts." },
      { name: "CircleAlert", icon: CircleAlert, use: "Critical alerts and a value that does not add up." },
      { name: "AlertTriangle", icon: AlertTriangle, use: "Warnings and values to review." },
      { name: "CheckCircle2", icon: CheckCircle2, use: "Success and values you confirmed." },
      { name: "Lightbulb", icon: Lightbulb, use: "Advice alerts." },
      { name: "Megaphone", icon: Megaphone, use: "The info Banner." },
      { name: "PencilLine", icon: PencilLine, use: "A value you edited (ConfidenceMarker)." },
    ],
  },
  {
    title: "Files, theme and Lumen",
    icons: [
      { name: "FileText", icon: FileText, use: "A file in a list or a document preview." },
      { name: "Sun", icon: Sun, use: "Light theme, in the theme switch." },
      { name: "Moon", icon: Moon, use: "Dark theme, in the theme switch." },
      { name: "LumenMark", icon: LumenMark, use: "A value Lumen read or suggested. Not the logo; never use it as one." },
    ],
  },
];
