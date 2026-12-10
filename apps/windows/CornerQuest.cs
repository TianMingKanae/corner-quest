using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
[assembly: AssemblyTitle("Corner Quest")]
[assembly: AssemblyVersion("1.0.0.0")]
internal static class CornerQuest {
    [STAThread] static void Main() {
        const string url = "https://tianmingkanae.github.io/corner-quest/";
        foreach (var root in new[]{Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData)}) {
            foreach (var relative in new[]{@"Microsoft\Edge\Application\msedge.exe", @"Google\Chrome\Application\chrome.exe"}) {
                var browser = Path.Combine(root, relative);
                if (File.Exists(browser)) { Process.Start(browser, "--app=" + url); return; }
            }
        }
        Process.Start(new ProcessStartInfo(url){UseShellExecute=true});
    }
}
