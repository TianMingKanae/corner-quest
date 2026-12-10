package tw.cornerquest.party;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
import android.net.Uri;
import android.widget.Button;
public final class QuestActivity extends Activity {
    private WebView game;
    private static final String GAME = "https://tianmingkanae.github.io/corner-quest/";
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        game=new WebView(this);
        game.setOnApplyWindowInsetsListener((v,i)->{v.setPadding(i.getSystemWindowInsetLeft(),i.getSystemWindowInsetTop(),i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom());return i;});
        game.getSettings().setJavaScriptEnabled(true);
        game.getSettings().setDomStorageEnabled(true);
        game.getSettings().setAllowFileAccess(false);
        game.getSettings().setAllowContentAccess(false);
        game.setWebChromeClient(new WebChromeClient());
        game.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request){
                Uri uri=request.getUrl();
                return !("https".equals(uri.getScheme()) && "tianmingkanae.github.io".equals(uri.getHost()) && uri.getPath().startsWith("/corner-quest/"));
            }
            @Override public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error){
                if(!request.isForMainFrame())return;
                Button retry=new Button(QuestActivity.this);retry.setText("重新連線 / Retry");
                retry.setOnClickListener(v->{setContentView(game);game.loadUrl(GAME);});setContentView(retry);
            }
        });
        setContentView(game);
        if(state==null || game.restoreState(state)==null)game.loadUrl(GAME);
    }
    @Override protected void onSaveInstanceState(Bundle state){super.onSaveInstanceState(state);game.saveState(state);}
    @Override public void onBackPressed(){if(game.canGoBack())game.goBack();else super.onBackPressed();}
}
