using System;
using System.Diagnostics;
using System.IO;
using System.Windows.Forms;

internal static class Championship
{
    [STAThread]
    private static void Main()
    {
        string home = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "Game", "index.html");
        if (!File.Exists(home))
        {
            MessageBox.Show("Game/index.html", "BIG CHAMPIONSHIP", MessageBoxButtons.OK, MessageBoxIcon.Error);
            return;
        }
        string url = new Uri(home).AbsoluteUri;
        var roots = new[] {Environment.SpecialFolder.ProgramFilesX86, Environment.SpecialFolder.ProgramFiles, Environment.SpecialFolder.LocalApplicationData};
        foreach (string browser in new[] {@"Microsoft\Edge\Application\msedge.exe", @"Google\Chrome\Application\chrome.exe"})
        {
            foreach (var root in roots)
            {
                string exe = Path.Combine(Environment.GetFolderPath(root), browser);
                if (!File.Exists(exe)) continue;
                Process.Start(new ProcessStartInfo(exe, "--app=\"" + url + "\"") {UseShellExecute = false});
                return;
            }
        }
        Process.Start(new ProcessStartInfo(home) {UseShellExecute = true});
    }
}
