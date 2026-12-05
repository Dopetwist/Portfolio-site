import Icons from "./Icons";

function ThemeMode({ lightTheme, setLightTheme }) {
    return (
        <button
            type="button"
            className="mode-con"
            onClick={() => setLightTheme(!lightTheme)}
            aria-label={lightTheme ? "Switch to dark mode" : "Switch to light mode"}
            aria-pressed={lightTheme}
        >
                { lightTheme ? <Icons.Moon id="toggle-icon"/>
                    : <Icons.Sun id="toggle-icon" /> }
        </button>
    )
}

export default ThemeMode;