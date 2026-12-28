using System;
using System.IO;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using System.Windows.Media;
using ICSharpCode.AvalonEdit;
using ICSharpCode.AvalonEdit.Highlighting;
using ICSharpCode.AvalonEdit.Search;
using Microsoft.Win32;

namespace GreenNotePro;

public partial class MainWindow : Window
{
    private bool _isDark = true;
    private int _untitledCount = 0;

    public MainWindow()
    {
        InitializeComponent();
        NewTab();
        InputBindings.Add(new KeyBinding(new RelayCommand(() => NewTab()), Key.N, ModifierKeys.Control));
        InputBindings.Add(new KeyBinding(new RelayCommand(() => OpenFile()), Key.O, ModifierKeys.Control));
        InputBindings.Add(new KeyBinding(new RelayCommand(() => SaveFile()), Key.S, ModifierKeys.Control));
    }

    private TextEditor? ActiveEditor => (EditorTabs.SelectedItem as TabItem)?.Content as TextEditor;

    private void NewTab(string? path = null, string content = "")
    {
        var editor = new TextEditor {
            Text = content, FontFamily = new FontFamily("Consolas"), FontSize = 14,
            ShowLineNumbers = true, Background = Brushes.Transparent,
            Foreground = Brushes.White, HorizontalScrollBarVisibility = ScrollBarVisibility.Auto,
            VerticalScrollBarVisibility = ScrollBarVisibility.Auto
        };
        editor.TextChanged += (_, _) => UpdateStatus();
        editor.TextArea.Caret.PositionChanged += (_, _) => UpdateStatus();
        if (path != null) SetSyntax(editor, path);
        var tab = new TabItem { Header = path != null ? Path.GetFileName(path) : $"Untitled-{++_untitledCount}", Content = editor, Tag = path };
        EditorTabs.Items.Add(tab);
        EditorTabs.SelectedItem = tab;
        UpdateStatus();
    }

    private static void SetSyntax(TextEditor editor, string path)
    {
        var ext = Path.GetExtension(path);
        editor.SyntaxHighlighting = HighlightingManager.Instance.GetDefinitionByExtension(ext);
    }

    private void OpenFile()
    {
        var dialog = new OpenFileDialog { Filter = "All files (*.*)|*.*", Multiselect = true };
        if (dialog.ShowDialog() != true) return;
        foreach (var path in dialog.FileNames)
            NewTab(path, File.ReadAllText(path));
    }

    private void SaveFile(bool saveAs = false)
    {
        if (EditorTabs.SelectedItem is not TabItem tab || ActiveEditor is not { } editor) return;
        var path = saveAs ? null : tab.Tag as string;
        if (path == null)
        {
            var dialog = new SaveFileDialog { FileName = tab.Header.ToString(), Filter = "All files (*.*)|*.*" };
            if (dialog.ShowDialog() != true) return;
            path = dialog.FileName;
        }
        File.WriteAllText(path, editor.Text);
        tab.Tag = path;
        tab.Header = Path.GetFileName(path);
        SetSyntax(editor, path);
        UpdateStatus();
    }

    private void UpdateStatus()
    {
        var editor = ActiveEditor;
        if (editor == null) return;
        StatusText.Text = (EditorTabs.SelectedItem as TabItem)?.Header?.ToString() ?? "Ready";
        PositionText.Text = $"Ln {editor.TextArea.Caret.Line}, Col {editor.TextArea.Caret.Column} | {editor.Document.LineCount} lines";
    }

    private void NewFile_Click(object sender, RoutedEventArgs e) => NewTab();
    private void OpenFile_Click(object sender, RoutedEventArgs e) => OpenFile();
    private void SaveFile_Click(object sender, RoutedEventArgs e) => SaveFile();
    private void SaveAsFile_Click(object sender, RoutedEventArgs e) => SaveFile(true);
    private void Exit_Click(object sender, RoutedEventArgs e) => Close();
    private void Find_Click(object sender, RoutedEventArgs e) { if (ActiveEditor is { } editor) SearchPanel.Install(editor.TextArea).Open(); }
    private void Replace_Click(object sender, RoutedEventArgs e) { if (ActiveEditor is { } editor) SearchPanel.Install(editor.TextArea).Open(); }
    private void EditorTabs_SelectionChanged(object sender, SelectionChangedEventArgs e) => UpdateStatus();
    private void ToggleTheme_Click(object sender, RoutedEventArgs e)
    {
        _isDark = !_isDark;
        Background = new SolidColorBrush((Color)ColorConverter.ConvertFromString(_isDark ? "#1E1E1E" : "#FFFFFF"));
        foreach (TabItem tab in EditorTabs.Items)
            if (tab.Content is TextEditor editor) editor.Foreground = _isDark ? Brushes.White : Brushes.Black;
    }
    private void IncreaseFont_Click(object sender, RoutedEventArgs e) { if (ActiveEditor is { } editor) editor.FontSize += 2; }
    private void DecreaseFont_Click(object sender, RoutedEventArgs e) { if (ActiveEditor is { } editor) editor.FontSize = Math.Max(8, editor.FontSize - 2); }
}

public class RelayCommand : ICommand
{
    private readonly Action _action;
    public RelayCommand(Action action) => _action = action;
    public bool CanExecute(object? parameter) => true;
    public void Execute(object? parameter) => _action();
    public event EventHandler? CanExecuteChanged { add { } remove { } }
}