import { ThemeOptions } from '@mui/material';
import { BankingThemeName } from './appConfig';

const forgeTheme: ThemeOptions = {
  palette: {
    mode: 'dark',
    primary:    { main: '#10B981', light: '#34D399', dark: '#059669', contrastText: '#0B0F17' },
    secondary:  { main: '#06B6D4', light: '#22D3EE', dark: '#0891B2', contrastText: '#0B0F17' },
    error:      { main: '#F43F5E', light: '#FB7185', dark: '#E11D48', contrastText: '#F8FAFC' },
    success:    { main: '#10B981', light: '#34D399', dark: '#059669', contrastText: '#0B0F17' },
    warning:    { main: '#F59E0B', contrastText: '#0B0F17' },
    background: { default: '#0B0F17', paper: '#151D2A' },
    text:       { primary: '#F8FAFC', secondary: '#94A3B8', disabled: '#334155' },
    divider:    '#222F43',
    action: {
      active: '#10B981', hover: 'rgba(16,185,129,0.08)', selected: 'rgba(16,185,129,0.12)',
      disabled: '#334155', disabledBackground: 'rgba(16,185,129,0.06)',
    },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiPaper:       { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiDialog:      { styleOverrides: { paper: { backgroundColor: '#151D2A', border: '1px solid #222F43', boxShadow: '0 0 40px rgba(16,185,129,0.1), 0 8px 32px rgba(0,0,0,0.7)', borderRadius: '16px' } } },
    MuiDialogTitle: { styleOverrides: { root: { color: '#F8FAFC', borderBottom: '1px solid #222F43', fontWeight: 700 } } },
    MuiDialogContent: { styleOverrides: { root: { paddingTop: '16px !important' } } },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': { backgroundColor: '#0B0F17', borderRadius: '8px', '& fieldset': { borderColor: '#222F43' }, '&:hover fieldset': { borderColor: '#10B981' }, '&.Mui-focused fieldset': { borderColor: '#10B981', borderWidth: '2px' } },
          '& .MuiInputLabel-root': { color: '#94A3B8' },
          '& .MuiInputLabel-root.Mui-focused': { color: '#10B981' },
          '& .MuiInputBase-input': { color: '#F8FAFC' },
          '& .MuiFormHelperText-root': { color: '#94A3B8' },
          '& .MuiFormHelperText-root.Mui-error': { color: '#F43F5E' },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: '8px', textTransform: 'none', fontWeight: 600, transition: 'all 0.2s' },
        containedPrimary: { background: 'linear-gradient(135deg, #059669, #10B981)', color: '#0B0F17', '&:hover': { background: 'linear-gradient(135deg, #10B981, #34D399)', transform: 'scale(1.02)', boxShadow: '0 2px 10px rgba(16,185,129,0.3)' }, '&.Mui-disabled': { background: 'rgba(16,185,129,0.12)', color: '#334155' } },
        text: { color: '#94A3B8', '&:hover': { color: '#10B981', backgroundColor: 'rgba(16,185,129,0.08)' } },
      },
    },
    MuiStepIcon:      { styleOverrides: { root: { color: '#222F43', '&.Mui-active': { color: '#10B981' }, '&.Mui-completed': { color: '#34D399' } } } },
    MuiStepLabel:     { styleOverrides: { label: { color: '#94A3B8', '&.Mui-active': { color: '#10B981' }, '&.Mui-completed': { color: '#34D399' } } } },
    MuiStepConnector: { styleOverrides: { line: { borderColor: '#222F43' } } },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: '8px' },
        filledSuccess: { backgroundColor: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', color: '#F8FAFC' },
        filledError:   { backgroundColor: 'rgba(244,63,94,0.15)',  border: '1px solid rgba(244,63,94,0.3)',  color: '#F8FAFC' },
        standardError: { backgroundColor: 'rgba(244,63,94,0.10)',  border: '1px solid rgba(244,63,94,0.25)', color: '#F8FAFC' },
      },
    },
    MuiIconButton:    { styleOverrides: { root: { color: '#94A3B8', transition: 'all 0.2s', '&:hover': { color: '#10B981', backgroundColor: 'rgba(16,185,129,0.08)' } } } },
    MuiSkeleton:      { styleOverrides: { root: { backgroundColor: 'rgba(16,185,129,0.08)' } } },
    MuiBackdrop:      { styleOverrides: { root: { backgroundColor: 'rgba(0,0,0,0.8)' } } },
    MuiInputAdornment:{ styleOverrides: { root: { color: '#94A3B8' } } },
  },
};

export const APP_PRIMARY_COLOR = '#10B981';
export const muiThemes: Record<BankingThemeName, ThemeOptions> = {
  bhrp: forgeTheme,
  default: forgeTheme,
};
export const lightTheme = forgeTheme;
export const darkTheme  = forgeTheme;
export const themes: Record<'dark' | 'light', ThemeOptions> = {
  light: forgeTheme,
  dark:  forgeTheme,
};
