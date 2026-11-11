const DESKTOP_VERSION = "0.1.8";

const DOWNLOADS_PAGE_PATH = "/downloads";

const INSTALLERS_SECTION_ID = "installers";

const DOWNLOADS_ORIGIN = "https://downloads.bracketview.in";

const WINDOWS_MSI_URL =
    `${DOWNLOADS_ORIGIN}/releases/${DESKTOP_VERSION}/BracketView_${DESKTOP_VERSION}_x64_en-US.msi`;

const WINDOWS_EXE_URL =
    `${DOWNLOADS_ORIGIN}/releases/${DESKTOP_VERSION}/BracketView_${DESKTOP_VERSION}_x64-setup.exe`;

const WINDOWS_ARCH_LABEL = "Windows x64";

const LINUX_APPIMAGE_URL =
    `${DOWNLOADS_ORIGIN}/releases/${DESKTOP_VERSION}/BracketView_${DESKTOP_VERSION}_amd64.AppImage`;

const LINUX_DEB_URL =
    `${DOWNLOADS_ORIGIN}/releases/${DESKTOP_VERSION}/BracketView_${DESKTOP_VERSION}_amd64.deb`;

const LINUX_ARCH_LABEL = "Linux x86_64";

/** Local file size cap in the desktop app — not the web Free 5 MB limit. */
const DESKTOP_LOCAL_FILE_MAX_MB = 200;
const DESKTOP_LOCAL_FILE_LABEL = `${DESKTOP_LOCAL_FILE_MAX_MB} MB`;

const WINDOWS_EXE_SHA256 =
    "18E8CDCEA7881E190A4F5A7F7908449FCE3B4B3965894CE40AD5B26CB6500132";
const WINDOWS_MSI_SHA256 =
    "0F1666B30F172EC2C4E07F56C85FBA000B261EADB561C00F05BE44E43D776F6B";

type DesktopInstaller = {
    label: string;
    href: string;
    sha256?: string;
};

type DesktopPlatformGroup = {
    id: "windows" | "linux";
    heading: string;
    installers: readonly DesktopInstaller[];
};

type DesktopRelease = {
    version: string;
    label: string;
    platforms: readonly DesktopPlatformGroup[];
};

const LATEST_RELEASE: DesktopRelease = {
    version: DESKTOP_VERSION,
    label: "Latest",
    platforms: [
        {
            id: "windows",
            heading: "Windows",
            installers: [
                {
                    label: "Windows (x64) Setup",
                    href: WINDOWS_EXE_URL,
                    sha256: WINDOWS_EXE_SHA256,
                },
                {
                    label: "Windows (x64) MSI",
                    href: WINDOWS_MSI_URL,
                    sha256: WINDOWS_MSI_SHA256,
                },
            ],
        },
        {
            id: "linux",
            heading: "Linux",
            installers: [
                { label: "Linux AppImage (x64)", href: LINUX_APPIMAGE_URL },
                { label: "Linux .deb (x64)", href: LINUX_DEB_URL },
            ],
        },
    ],
};

export {
    DESKTOP_LOCAL_FILE_LABEL,
    DESKTOP_LOCAL_FILE_MAX_MB,
    DESKTOP_VERSION,
    DOWNLOADS_ORIGIN,
    DOWNLOADS_PAGE_PATH,
    INSTALLERS_SECTION_ID,
    LATEST_RELEASE,
    LINUX_APPIMAGE_URL,
    LINUX_ARCH_LABEL,
    LINUX_DEB_URL,
    WINDOWS_ARCH_LABEL,
    WINDOWS_EXE_URL,
    WINDOWS_MSI_URL,
};
export type { DesktopInstaller, DesktopPlatformGroup, DesktopRelease };
